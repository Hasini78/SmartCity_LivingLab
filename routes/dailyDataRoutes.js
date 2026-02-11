// routes/dailyDataRoutes.js
import express from "express";
import DailyData from "../models/DailyData.js";
import { verifyDailyData } from "../controllers/dailyDataController.js"; // import controller

const router = express.Router();

// GET /api/daily-data?days=30
router.get("/", async (req, res) => {
  try {
    let { days } = req.query;
    days = days ? parseInt(days) : null;

    const query = {};
    if (days) {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days + 1); // last N days
      query.date = { $gte: startDate.toISOString().slice(0, 10) };
    }

    const data = await DailyData.find(query).sort({ date: 1 }); // oldest first

    const result = data.map(d => ({
      date: d.date,
      temperature: d.temperature,
      humidity: d.humidity,
      airQuality: d.airQuality,
      windSpeed: d.windSpeed,
      precipitation: d.precipitation,
      verifiedOnChain: true // can keep true for now
    }));

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -----------------------------
// NEW: GET /api/daily-data/verify/:sensorId/:date
// -----------------------------
router.get("/verify/:sensorId/:date", verifyDailyData);

export default router;