import express from "express";
import  Sensor from "../models/Sensor.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Create a new sensor
router.post("/",authMiddleware, async (req, res) => {
    const sensor = await Sensor.create(req.body);
    res.json(sensor);
});

// Get all sensors
router.get("/", authMiddleware,async (req, res) => {
    const sensors = await Sensor.find();
    res.json(sensors);
});

export default router;