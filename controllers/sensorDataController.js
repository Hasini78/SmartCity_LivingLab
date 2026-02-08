import SensorData from "../models/SensorData.js";
import Sensor from "../models/Sensor.js";

// INSERT sensor data
export const addSensorData = async (req, res) => {
  try {
    const { sensorId, temperature, humidity, airQuality, windSpeed, precipitation } = req.body;

    const sensor = await Sensor.findById(sensorId);
    if (!sensor) {
      return res.status(404).json({ message: "Sensor not found" });
    }

    const data = new SensorData({
      sensorId,
      temperature,
      humidity,
      airQuality,
      windSpeed,
      precipitation
    });

    await data.save();
    res.status(201).json({ message: "Sensor data inserted", data });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// FETCH sensor data
export const getSensorDataBySensor = async (req, res) => {
  try {
    const { sensorId } = req.params;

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
