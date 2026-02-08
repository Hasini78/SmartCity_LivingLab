import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        enum: ["CSE","ECE","MECH","CIVIL","EEE","IT","IOT"],
    }
},
   {timestamps:true}

);

const Department = mongoose.models.Department||mongoose.model("Department",departmentSchema);
export default Department;