import cron from "node-cron";
import {importKaggleData} from "../services/kaggle.service.js";

// Schedule a cron job to run every 4 hours
cron.schedule("0 */4 * * *", async () => {
    console.log("Running 4-hour Kaggle data import job...");    
    await importKaggleData();
});