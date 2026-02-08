import Department from "../models/Department.js";

const createDepartment = async (data) => {
  const department = new Department(data);
  return await department.save();
};

const getAllDepartments = async () => {
  return await Department.find();
};

export default {
  createDepartment,
  getAllDepartments
};
