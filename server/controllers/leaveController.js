import Employee from "../models/Employee.js";
import Leave from "../models/Leave.js";

const addLeave = async (req, res) => {
  try {
    const { userId, leaveType, startDate, endDate, reason } = req.body;
    const employee = await Employee.findOne({ userId });

    if (!employee) {
      return res.status(400).json({
        success: false,
        error: "Employee record not found for this user",
      });
    }

    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      startDate,
      endDate,
      reason,
    });

    await newLeave.save();
    return res
      .status(200)
      .json({ success: true, message: "Leave added successfully" });
  } catch (error) {
    console.error("Error adding leave:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};
const getLeaves = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findOne({ userId: id });

    const leaves = await Leave.find({ employeeId: employee._id });

    return res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error("Error fetching leaves:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};
export { addLeave, getLeaves };
