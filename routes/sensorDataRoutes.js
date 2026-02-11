import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { 
  getSensorDataBySensor,
  addSensorData
} from "../controllers/sensorDataController.js";
import { aggregateDailyData } from "../controllers/sensorDataController.js";

const router = express.Router();

// INSERT sensor data
router.post("/", authMiddleware, addSensorData);

// FETCH sensor data
router.get("/:sensorId", authMiddleware, getSensorDataBySensor);

// Aggregation sensor data
router.post("/aggregate-test", async (req, res) => {
  await aggregateDailyData();
  res.json({ message: "Aggregation triggered manually" });
});

export default router;
