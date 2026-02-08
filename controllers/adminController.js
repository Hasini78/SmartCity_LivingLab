import User from "../models/User.js";
import Department from "../models/Department.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const usersCount = await User.countDocuments();
    const departmentsCount = await Department.countDocuments();

    res.json({
      message: "Admin Dashboard Data",
      usersCount,
      departmentsCount
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
