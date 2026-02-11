import SensorData from "../models/SensorData.js";
import Sensor from "../models/Sensor.js";
import DailyData from "../models/DailyData.js";
import { Wallet, JsonRpcProvider, Contract, keccak256, toUtf8Bytes } from "ethers";
import dotenv from "dotenv";
dotenv.config();


// ======================
// INSERT SENSOR DATA
// ======================
export const addSensorData = async (req, res) => {
  try {
    const {
      sensorId, // e.g. "VJIM_01"
      temperature,
      humidity,
      airQuality,
      windSpeed,
      precipitation
    } = req.body;

    // Find sensor by sensorId STRING
    const sensor = await Sensor.findOne({ sensorId });

    if (!sensor) {
      return res.status(404).json({ message: "Sensor not found" });
    }

    const data = new SensorData({
      sensorId: sensor._id, // store Mongo ObjectId internally
      temperature,
      humidity,
      airQuality,
      windSpeed,
      precipitation
    });

    await data.save();

    res.status(201).json({
      message: "Sensor data inserted",
      data
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ======================
// FETCH LAST 50 SENSOR READINGS
// ======================
export const getSensorDataBySensor = async (req, res) => {
  try {
    const { sensorId } = req.params;

    // Find by sensorId STRING
    const sensor = await Sensor.findOne({ sensorId });

    if (!sensor) {
      return res.status(404).json({ message: "Sensor not found" });
    }

    const data = await SensorData.find({ sensorId: sensor._id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(data);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ======================
// SEPOLIA / ETHERS SETUP
// ======================
const provider = new JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
const wallet = new Wallet(process.env.SEPOLIA_PRIVATE_KEY, provider);

const contractAddress = process.env.SMARTCITY_CONTRACT_ADDRESS;

const contractABI = [
  "function storeDailyHash(string sensorId,uint256 date,bytes32 dataHash) external"
];

const contract = new Contract(contractAddress, contractABI, wallet);


// ======================
// DAILY AGGREGATION + BLOCKCHAIN
// ======================
export const aggregateDailyData = async () => {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const start = new Date(today + "T00:00:00Z");
    const end = new Date(today + "T23:59:59Z");

    const sensors = await Sensor.find({ status: "active" });

    if (!sensors.length) {
      console.log("No active sensors found");
      return;
    }

    for (const sensor of sensors) {

      const data = await SensorData.find({
        sensorId: sensor._id,
        createdAt: { $gte: start, $lte: end }
      });

      if (!data.length) {
        console.log(`No data for sensor ${sensor.sensorId}`);
        continue;
      }

      const avg = {
        temperature: data.reduce((sum, d) => sum + d.temperature, 0) / data.length,
        humidity: data.reduce((sum, d) => sum + d.humidity, 0) / data.length,
        airQuality: data.reduce((sum, d) => sum + d.airQuality, 0) / data.length,
        windSpeed: data.reduce((sum, d) => sum + d.windSpeed, 0) / data.length,
        precipitation: data.reduce((sum, d) => sum + d.precipitation, 0) / data.length
      };

      const dataString =
        `${sensor.sensorId}|${today}|${avg.temperature}|${avg.humidity}|${avg.airQuality}|${avg.windSpeed}|${avg.precipitation}`;

      const dataHash = keccak256(toUtf8Bytes(dataString));

      // Save per sensor in Mongo
      await DailyData.findOneAndUpdate(
        { sensorId: sensor._id, date: today },
        {
          sensorId: sensor._id,
          date: today,
          ...avg,
          hash: dataHash
        },
        { upsert: true, new: true }
      );

      const numericDate = Number(today.replaceAll("-", ""));

      const tx = await contract.storeDailyHash(
        sensor.sensorId,
        numericDate,
        dataHash
      );
      
      await tx.wait();

      console.log(`Stored ${sensor.sensorId} daily data on blockchain`);
    }

    console.log(`All sensors aggregated for ${today}`);

  } catch (err) {
    console.error("Aggregation failed:", err);
  }
};