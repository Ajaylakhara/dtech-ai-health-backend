const Department = require('../models/Department');

const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find({ isActive: true }).populate('headOfDepartment');
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createDepartment = async (req, res) => {
  const { name, description, headOfDepartment, image, consultationFee } = req.body;
  try {
    const exists = await Department.findOne({ name });
    if (exists) return res.status(400).json({ message: 'Department already exists' });
    const department = await Department.create({ name, description, headOfDepartment, image, consultationFee });
    res.status(201).json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) return res.status(404).json({ message: 'Department not found' });
    
    // Explicitly update fields
    if (req.body.name) department.name = req.body.name;
    if (req.body.description) department.description = req.body.description;
    if (req.body.image) department.image = req.body.image;
    if (req.body.headOfDepartment) department.headOfDepartment = req.body.headOfDepartment;
    if (req.body.isActive !== undefined) department.isActive = req.body.isActive;
    if (req.body.consultationFee !== undefined) department.consultationFee = req.body.consultationFee;

    const updatedDepartment = await department.save();
    res.json(updatedDepartment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) return res.status(404).json({ message: 'Department not found' });
    res.json({ message: 'Department removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDepartments, createDepartment, updateDepartment, deleteDepartment };
