import mongoose from "mongoose";

const dailyDataSchema = new mongoose.Schema({
  sensorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sensor",
    required: true
  },

  date: {
    type: String, // YYYY-MM-DD
    required: true
  },

  temperature: Number,
  humidity: Number,
  airQuality: Number,
  windSpeed: Number,
  precipitation: Number,

  hash: String

}, { timestamps: true });


dailyDataSchema.index({ sensorId: 1, date: 1 }, { unique: true });

const DailyData =
  mongoose.models.DailyData ||
  mongoose.model("DailyData", dailyDataSchema);

export default DailyData;