import User from "../models/User.js";
import bcrypt from "bcryptjs";

const createUser = async (userData) => {
  const hashedPassword = await bcrypt.hash(userData.password, 10);

  const user = new User({
    ...userData,
    password: hashedPassword
  });

  return await user.save();
};

const getAllUsers = async () => {
  return await User.find().select("-password");
};

export default {
  createUser,
  getAllUsers
};
