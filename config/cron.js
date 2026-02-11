import cron from "node-cron";
import { importKaggleData } from "../services/kaggle.service.js";
import { aggregateDailyData } from "../controllers/sensorDataController.js";

// -----------------------------
// 4-Hour Kaggle Data Import
// -----------------------------
cron.schedule(
  "0 */4 * * *",
  async () => {
    console.log(`[${new Date().toISOString()}] 🔄 Running 4-hour Kaggle data import job...`);
    try {
      await importKaggleData();
      console.log(`[${new Date().toISOString()}] ✅ Kaggle data import completed`);
    } catch (err) {
      console.error(`[${new Date().toISOString()}] ❌ Kaggle import failed:`, err);
    }
  },
  { timezone: "Asia/Kolkata" } // <<< runs according to IST
);

// -----------------------------
// Daily Aggregation & Blockchain Update
// -----------------------------
cron.schedule(
  "0 2 * * *",
  async () => {
    console.log(`[${new Date().toISOString()}] 🚀 Running daily sensor data aggregation...`);
    try {
      await aggregateDailyData();
      console.log(`[${new Date().toISOString()}] ✅ Daily aggregation + blockchain update completed`);
    } catch (err) {
      console.error(`[${new Date().toISOString()}] ❌ Aggregation failed:`, err);
    }
  },
  { timezone: "Asia/Kolkata" } // <<< runs at 2 AM IST
);