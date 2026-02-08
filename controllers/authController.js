import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = async(req,res)=>{
    const {name,email,password,department} = req.body;

    //hash the password before saving
    const hash = await bcrypt.hash(password,10);

    //create a new user in the database
    const user = await User.create({
        name,
        email,
        password: hash,
        department
    });

    res.json(user);
}

export const login = async(req,res)=>{
    const {email,password} = req.body;

    //find the user by email    
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({message: "User not found"});
    }

    //compare entered password with hashed password in db
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message: "Wrong password"});
    }

    //generate a JWT token
    const token = jwt.sign(
        {
            id: user._id,
            role: user.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );

    res.json({token});
}