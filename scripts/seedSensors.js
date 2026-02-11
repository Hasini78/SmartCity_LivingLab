import mongoose from "mongoose";
import dotenv from "dotenv";
import Sensor from "../models/Sensor.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const sensors = [
  { sensorId: "VJIM_01", locationName: "VJIM", latitude: 17.541123182307324, longitude: 78.38586448129587 },
  { sensorId: "SPORTS_01", locationName: "Sports Block", latitude: 17.540603638877265, longitude: 78.38558199698198 },
  { sensorId: "PEB_01", locationName: "PEB Block", latitude: 17.54023235722309, longitude: 78.38642046273941 },
  { sensorId: "E_01", locationName: "E Block", latitude: 17.537679219399802, longitude: 78.38528281232637 },
  { sensorId: "C_01", locationName: "C Block", latitude: 17.53807107976337, longitude: 78.38479424132976 },
  { sensorId: "B_01", locationName: "B Block", latitude: 17.53765799772649, longitude: 78.38492298431761 },
  { sensorId: "A_01", locationName: "A Block", latitude: 17.53736054845796, longitude: 78.38481066898211 },
  { sensorId: "D_01", locationName: "D Block", latitude: 17.53656768954539, longitude: 78.38498254938077 },
  { sensorId: "PG_01", locationName: "PG Block", latitude: 17.536774561609427, longitude: 78.38455253661171 }
];

for (const s of sensors) {
  const exists = await Sensor.findOne({ sensorId: s.sensorId });
  if (!exists) {
    await Sensor.create(s);
    console.log(`Inserted sensor ${s.sensorId}`);
  } else {
    console.log(`Sensor ${s.sensorId} already exists`);
  }
}

console.log("All sensors seeded ✅");
process.exit(0);