const mongoose = require("mongoose");
const todomodel = require("../models/todomodel");

exports.createTask = async (req, res) => {
  const { title, description, completed = false } = req.body || {};

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    typeof completed !== "boolean"
  ) {
    return res.status(400).json({
      success: false,
      error: "Provide a title, description, and a boolean completed value.",
    });
  }

  try {
    const todo = await todomodel.create({
      title: title.trim(),
      description: description.trim(),
      completed,
    });
    return res.status(201).json({ success: true, data: todo });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, error: "Invalid task details" });
    }
    console.error("Task creation failed:", error);
    return res.status(500).json({ success: false, error: "Unable to create task" });
  }
};

exports.viewTasks = async (req, res) => {
  try {
    const tasks = await todomodel.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    console.error("Task retrieval failed:", error);
    return res.status(500).json({ success: false, error: "Unable to retrieve tasks" });
  }
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { data } = req.body || {};

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return res.status(400).json({
      success: false,
      message: "Please provide valid task fields to update",
    });
  }

  const allowedFields = ["title", "description", "completed"];
  const updates = Object.fromEntries(
    Object.entries(data).filter(([key]) => allowedFields.includes(key)),
  );

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Only title, description, and completed can be updated",
    });
  }

  if ("title" in updates) {
    if (typeof updates.title !== "string" || !updates.title.trim()) {
      return res.status(400).json({ success: false, message: "Title cannot be empty" });
    }
    updates.title = updates.title.trim();
  }

  if ("description" in updates) {
    if (typeof updates.description !== "string" || !updates.description.trim()) {
      return res.status(400).json({ success: false, message: "Description cannot be empty" });
    }
    updates.description = updates.description.trim();
  }

  if ("completed" in updates && typeof updates.completed !== "boolean") {
    return res.status(400).json({ success: false, message: "Completed must be a boolean" });
  }

  try {
    const todo = await todomodel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    return res.status(200).json({ success: true, data: todo });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, error: "Invalid task details" });
    }
    console.error("Task update failed:", error);
    return res.status(500).json({ success: false, error: "Unable to update task" });
  }
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }

  try {
    const todo = await todomodel.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    return res.status(200).json({
      success: true,
      message: "The task has been successfully deleted",
    });
  } catch (error) {
    console.error("Task deletion failed:", error);
    return res.status(500).json({ success: false, error: "Unable to delete task" });
  }
};
