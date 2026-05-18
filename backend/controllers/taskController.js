const Task = require("../models/Task");
const { getIO } = require("../socket/socket");

// CREATE TASK

const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            status,
            deadline,
        } = req.body;

        const task = await Task.create({
            user: req.user._id,
            title,
            description,
            category,
            status,
            deadline,
        });

        getIO().emit("taskCreated");

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// GET ALL TASKS OF LOGGED-IN USER

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user._id,
        }).sort({
            createdAt: -1,
        });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// UPDATE TASK

const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        if (
            task.user.toString() !==
            req.user._id.toString()
        ) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const updatedTask =
            await Task.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                }
            );

        getIO().emit("taskUpdated");

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// DELETE TASK

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        if (
            task.user.toString() !==
            req.user._id.toString()
        ) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        await task.deleteOne();

        getIO().emit("taskDeleted");

        res.status(200).json({
            message: "Task deleted",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
};