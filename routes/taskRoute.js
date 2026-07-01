const express = require("express");
const router = express.Router();

const { auth } = require("../middleware/auth");

const {
  createTask,
  getAllTasks,
  getTaskByID,
  updateStatus,
  updateTask,
  deleteTask,
  getTasksByStatus,
  getTasksBySelectedMonth,
  getTotalTasks,
  getCompletedTasks,
  getPendingTasks,
  getInProgressTasks,
  getDashboard,
  
} = require("../controllers/taskController");

router.post("/create", auth, createTask);

router.get("/getAll", auth, getAllTasks);

router.get("/getTask/:ID", auth, getTaskByID);

router.patch("/updateStatus/:ID", auth, updateStatus);

router.put("/updateTask/:ID", auth, updateTask);

router.delete("/delete/:ID", auth, deleteTask);

router.get("/getTasksByStatus", auth, getTasksByStatus);

router.get("/getTasksBySelectedMonth", auth, getTasksBySelectedMonth);

router.get("/getTotalTasks", getTotalTasks);

router.get("/getCompletedTasks", getCompletedTasks);

router.get("/getPendingTasks", getPendingTasks);

router.get("/getInProgressTasks", getInProgressTasks);

router.get("/dashboard", getDashboard);

module.exports = router;