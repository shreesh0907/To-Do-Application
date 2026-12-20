const todomodel = require('../models/todomodel')

/* Function: Creating a new task */
exports.createTask = async (req, res) => {
    const { title, description, completed } = req.body;

    if (!title || !description || completed === undefined) {
        return res.status(400).json({
            success: false,
            error: 'Please fill all the fields'
        });
    }

    try {
        const todo = await todomodel.create(req.body);
        return res.status(201).json({
            success: true,
            data: todo
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

/* Function: View all the tasks */
exports.viewTasks = async (req, res) => {
    const todo = await todomodel.find();
    return res.status(200).json({
        success: true,
        data: todo
    });
};

/* Function: Update a task by its ID */
exports.updateTask = async (req, res) => {
    const { id } = req.params;
    const { data } = req.body;

    if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Please provide task fields to update'
        });
    }

    const todo = await todomodel.findByIdAndUpdate(id, data, {
        returnDocument: 'after',
        runValidators: true
    });

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'Task not found'
        });
    }

    return res.status(200).json({
        success: true,
        data: todo
    });
};

/* Function: Delete a task by its ID */
exports.deleteTask = async (req, res) => {
    const { id } = req.params;
    const todo = await todomodel.findByIdAndDelete(id);

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'Task not found'
        });
    }

    return res.status(200).json({
        success: true,
        message: 'The task has been successfully deleted'
    });
};
