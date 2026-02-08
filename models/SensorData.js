import mongoose from "mongoose";

const sensorDataSchema = new mongoose.Schema({
    sensorId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sensor"
    },
    temperature: Number,
    humidity: Number,
    airQuality: Number, 
    windSpeed : Number,
    precipitation: Number,
    createdAt:{
        type: Date,
        default: Date.now
    }
})

//auto delete after 7 days 
sensorDataSchema.index(
    {createdAt: 1},
    {expireAfterSeconds: 7 * 24 * 60 * 60}
);

const SensorData =mongoose.models.SensorData||mongoose.model("SensorData",sensorDataSchema);
export default SensorData;