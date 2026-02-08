import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum: ["admin","department","user"],
        default:"user"
    },
    department:{
        type: String,
        enum : ["CSE","ECE","MECH","CIVIL","EEE","IT","IOT"],
    },
},
   {timestamps:true}
);

const User = mongoose.models.User||mongoose.model("User",userSchema);
export default User;