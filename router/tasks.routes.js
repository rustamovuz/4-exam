const {Router} = require("express")
const { getAllTasks, getOneTask, addTask, updateTask, deleteTask, toggleTaskStatus, countCompletedTasks } = require("../controller/tasks.controller")

const taskRouter = Router()

taskRouter.get("/get_all_tasks",getAllTasks)
taskRouter.get("/get_one_task/:id",getOneTask)
taskRouter.post("/add_task",addTask)
taskRouter.put("/update_task/:id",updateTask)
taskRouter.delete("/delete_task/:id",deleteTask)
taskRouter.patch("/toggle_status/:id",toggleTaskStatus);
taskRouter.get("/count_completed",countCompletedTasks)
taskRouter.delete("/clear_completed",countCompletedTasks)
module.exports = taskRouter 