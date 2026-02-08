import Sensor from "../models/Sensor.js";

export const addSensor = async(req,res)=>{
    const sensor = await Sensor.create(req.body);
    res.json(sensor);
}

export const getSensors = async(req,res)=>{
    const sensors = await Sensor.find();
    res.json(sensors);
};