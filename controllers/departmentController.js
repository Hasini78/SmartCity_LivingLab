import DepartmentService from "../services/departmentService.js";

export const createDepartment = async (req, res) => {
  try {
    const department = await DepartmentService.createDepartment(req.body);
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getDepartments = async (req, res) => {
  try {
    const departments = await DepartmentService.getAllDepartments();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
