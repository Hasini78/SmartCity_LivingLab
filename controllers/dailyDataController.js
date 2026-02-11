import DailyData from "../models/DailyData.js";
import { ethers } from "ethers";
import SmartCityDailyData from "../abis/SmartCityDailyData.json"; 
import dotenv from "dotenv";

dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS,
  SmartCityDailyData.abi,
  provider
);

export const verifyDailyData = async (req, res) => {
  const { sensorId, date } = req.params;

  try {
    const dailyData = await DailyData.findOne({ sensorId, date });
    if (!dailyData) return res.status(404).json({ message: "Daily data not found in MongoDB" });

    const mongoHash = dailyData.dataHash;
    const blockchainHash = await contract.getDailyHash(sensorId, date);

    const verified = mongoHash === blockchainHash;

    res.json({ sensorId, date, mongoHash, blockchainHash, verified });
  } catch (err) {
    console.error("Verification failed:", err);
    res.status(500).json({ message: "Verification failed", error: err.message });
  }
};