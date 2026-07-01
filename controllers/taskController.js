const {sequelize} = require ('../config/db')
const Task = require ('../models/taskModel')
const { Op } = require("sequelize");

async function createTask(req, res) {
    const { title, description, startDate, endDate, status } = req.body;

    try {
        if (!title || !description || !startDate || !endDate) {
            return res.status(400).send({
                msg: "All Fields Required",
                success: false
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).send({
                msg: "End date should be greater than start date",
                success: false
            });
        }

        const newTask = await Task.create({
            title,
            description,
            startDate,
            endDate,
            status
        });

        res.status(201).send({
            success: true,
            msg: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            msg: "Server Error"
        });
    }
}


async function getAllTasks(req, res){
    try{
        const tasks = await Task.findAll()
        res.status(200).send({tasks:tasks,success:true})
    }catch (error){
        console.log(error)
        res.status(500).send({msg:"Server Error"})
    }
}


async function getTaskByID(req, res){
    const ID = req.params.ID
    try{
         const task = await Task.findByPk(ID)
         if(!task){
            return res.status(400).send({msg:"task not found",success:false})
         }
        return res.status(200).send({task:task,success:true})
    }catch (error){
        res.status(500).send({msg:"Server Error"})
    }
}

async function updateStatus(req, res) {
    const ID = req.params.ID;
    const status = req.body.status;

    try {

        const statusArr = [
            "Pending",
            "In Progress",
            "Completed"
        ];

        if (!statusArr.includes(status)) {
            return res.status(400).send({
                msg: "Invalid Status",
                success: false
            });
        }

        const taskForStatusUpdate = await Task.findByPk(ID);

        if (!taskForStatusUpdate) {
            return res.status(404).send({
                msg: "Task not found",
                success: false
            });
        }

        await taskForStatusUpdate.update({ status });

        res.status(200).send({
            success: true,
            msg: "Task status updated successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            msg: "Server Error"
        });
    }
}


async function updateTask(req,res){
    const ID = req.params.ID

    try {
         const taskForUpdate = await Task.findByPk(ID)
        // console.log(taskForUpdate)
        if(!taskForUpdate){
            return res.status(400).send({msg:"Task not found", success:false})
        }
            // add code for date validation 

        await taskForUpdate.update({
            title:req.body.title || taskForUpdate.title,
            description:req.body.description || taskForUpdate.description,
            startDate:req.body.startDate || taskForUpdate.startDate,
            endDate:req.body.endDate || taskForUpdate.endDate
        })
        res.status(200).send({msg:"Task updated successfully", success:true})
        
    } catch (error) {
        console.log(error)
        res.status(500).send({msg:"Server error"})
    }
}


async function deleteTask(req, res) {
    const ID = req.params.ID;

    try {

        const task = await Task.findByPk(ID);

        if (!task) {
            return res.status(404).send({success: false,msg: "Task not found"});
        }

        await task.destroy();

        res.status(200).send({success: true,msg: "Task deleted successfully"});

    } catch (error) {
        console.log(error);
        res.status(500).send({success: false,msg: "Server Error"});
    }
}

async function getTasksByStatus(req, res) {
  const { status } = req.query;

  try {
    if (!status) {
      return res.status(400).send({success: false,msg: "Status is required",});
    }

    const tasks = await Task.findAll({where: { status },});

    res.status(200).send({success: true,data: tasks,});
  } catch (error) {
    res.status(500).send({success: false,msg: "Server Error",});
  }
}

async function getTasksBySelectedMonth(req, res) {
  const { month, year } = req.query;
    console.log(month);
    console.log(year);
  try {
    if (!month || !year) {
      return res.status(400).send({success: false,msg: "Month and Year are required",});
    }

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    const tasks = await Task.findAll({
      where: {
        startDate: {
          [Op.gte]: startDate,
          [Op.lt]: endDate,
        },
      },
    });

    res.status(200).send({success: true,data: tasks,});
  } catch (error) {
    res.status(500).send({success: false,msg: "Server Error",});
  }
}
async function getTotalTasks(req, res) {
    try {
        const totalTasks = await Task.count();

        res.status(200).send({success: true,totalTasks});
    } catch (error) {
        res.status(500).send({success: false,msg: "Server Error"});
    }
}

async function getCompletedTasks(req, res) {
    try {
        const completedTasks = await Task.count({
            where: {
                status: "Completed"
            }
        });

        res.status(200).send({success: true,completedTasks});
    } catch (error) {
        res.status(500).send({success: false,msg: "Server Error"});
    }
}

async function getPendingTasks(req, res) {
    try {
        const pendingTasks = await Task.count({
            where: {
                status: "Pending"
            }
        });

        res.status(200).send({success: true,pendingTasks});
    } catch (error) {
        res.status(500).send({success: false,msg: "Server Error" });
    }
}

async function getInProgressTasks(req, res) {
    try {
        const inProgressTasks = await Task.count({
            where: {
                status: "In Progress"
            }
        });

        res.status(200).send({
            success: true,
            inProgressTasks
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            msg: "Server Error"
        });
    }
}

async function getDashboard(req, res) {
    try {

        const totalTasks = await Task.count();

        const pendingTasks = await Task.count({where: {status: "Pending"}});

        const inProgressTasks = await Task.count({where: {status: "In Progress"}});

        const completedTasks = await Task.count({where: {status: "Completed" } });

        res.status(200).send({
            success: true,
            data: {
                totalTasks,
                pendingTasks,
                inProgressTasks,
                completedTasks
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).send({success: false,msg: "Server Error"});
    }
}  



module.exports = {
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
    getDashboard

}

