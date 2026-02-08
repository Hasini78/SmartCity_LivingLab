import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { 
  getSensorDataBySensor,
  addSensorData
} from "../controllers/sensorDataController.js";

const router = express.Router();

// INSERT sensor data
router.post("/", authMiddleware, addSensorData);

// FETCH sensor data
router.get("/:sensorId", authMiddleware, getSensorDataBySensor);

export default router;
