import fs from "fs";
import csv from "csv-parser";
import Sensor from "../models/Sensor.js";
import SensorData from "../models/SensorData.js";

export const importKaggleData = async()=>{
    fs.createReadStream("data/kaggle.csv")
    .pipe(csv())
    .on("data",async (row)=>{
        const sensor = await Sensor.findOne({sensorId:row.sensorId});
        if(!sensor) return;

        await SensorData.create({
            sensorId: sensor._id,
            temperature: row.temperature,
            humidity: row.humidity,
            airQuality: row.airQuality,
            windSpeed: row.windSpeed,
            precipitation: row.precipitation
        });
    });
}