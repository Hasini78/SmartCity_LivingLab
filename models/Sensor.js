import mongoose from "mongoose";

const sensorSchema = new mongoose.Schema({
    sensorId :{type: String, unique: true},
    locationName: String,
    latitude : Number,
    longitude : Number,
    status:{
        type: String,
        enum: ["active","inactive"],
        default: "active"
    }
});

const Sensor = mongoose.models.Sensor||mongoose.model("Sensor",sensorSchema);
export default Sensor;
