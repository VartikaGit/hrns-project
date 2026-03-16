const Employee = require("../models/employee")

// Get all employees
exports.getEmployees = async (req, res) => {

try {

const employees = await Employee.find()

res.status(200).json(employees)

} catch (error) {

res.status(500).json({ error: error.message })

}

}


// Add new employee
exports.addEmployee = async (req, res) => {

try {

const employee = new Employee(req.body)

await employee.save()

res.status(201).json(employee)

} catch (error) {

res.status(500).json({ error: error.message })

}

}