const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");

const todoModel = require("../models/todomodel");
const controller = require("../controllers/todocontroller");
const connectDB = require("../config/globaldatabaseconnection");

const response = () => ({
  statusCode: 200,
  body: null,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(payload) {
    this.body = payload;
    return this;
  },
});

test("database startup fails clearly when MONGO_URI is missing", async () => {
  const previous = process.env.MONGO_URI;
  delete process.env.MONGO_URI;
  try {
    await assert.rejects(connectDB(), /MONGO_URI must be configured/);
  } finally {
    if (previous === undefined) delete process.env.MONGO_URI;
    else process.env.MONGO_URI = previous;
  }
});

test("createTask rejects invalid input without writing to MongoDB", async () => {
  const originalCreate = todoModel.create;
  let called = false;
  todoModel.create = async () => {
    called = true;
    return {};
  };

  try {
    const res = response();
    await controller.createTask({ body: { title: " ", description: "Description" } }, res);
    assert.equal(res.statusCode, 400);
    assert.equal(called, false);
  } finally {
    todoModel.create = originalCreate;
  }
});

test("createTask trims valid input and returns the created task", async () => {
  const originalCreate = todoModel.create;
  const created = { _id: new mongoose.Types.ObjectId(), title: "Task" };
  let payload;
  todoModel.create = async (data) => {
    payload = data;
    return created;
  };

  try {
    const res = response();
    await controller.createTask(
      { body: { title: " Task ", description: " Details ", completed: false } },
      res,
    );
    assert.deepEqual(payload, {
      title: "Task",
      description: "Details",
      completed: false,
    });
    assert.equal(res.statusCode, 201);
    assert.equal(res.body.data, created);
  } finally {
    todoModel.create = originalCreate;
  }
});

test("createTask reports database failures as server errors", async () => {
  const originalCreate = todoModel.create;
  todoModel.create = async () => {
    throw new Error("database unavailable");
  };

  try {
    const res = response();
    await controller.createTask(
      { body: { title: "Task", description: "Details" } },
      res,
    );
    assert.equal(res.statusCode, 500);
    assert.equal(res.body.error, "Unable to create task");
  } finally {
    todoModel.create = originalCreate;
  }
});

test("viewTasks returns tasks sorted newest first", async () => {
  const originalFind = todoModel.find;
  const tasks = [{ title: "Newest" }];
  let sort;
  todoModel.find = () => ({
    sort(value) {
      sort = value;
      return Promise.resolve(tasks);
    },
  });

  try {
    const res = response();
    await controller.viewTasks({}, res);
    assert.deepEqual(sort, { createdAt: -1 });
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.data, tasks);
  } finally {
    todoModel.find = originalFind;
  }
});

test("updateTask rejects invalid IDs before querying MongoDB", async () => {
  const originalUpdate = todoModel.findByIdAndUpdate;
  let called = false;
  todoModel.findByIdAndUpdate = async () => {
    called = true;
    return null;
  };

  try {
    const res = response();
    await controller.updateTask({ params: { id: "not-an-id" }, body: { data: { completed: true } } }, res);
    assert.equal(res.statusCode, 400);
    assert.equal(called, false);
  } finally {
    todoModel.findByIdAndUpdate = originalUpdate;
  }
});

test("deleteTask returns 404 when a valid task ID does not exist", async () => {
  const originalDelete = todoModel.findByIdAndDelete;
  todoModel.findByIdAndDelete = async () => null;

  try {
    const res = response();
    await controller.deleteTask(
      { params: { id: new mongoose.Types.ObjectId().toString() } },
      res,
    );
    assert.equal(res.statusCode, 404);
  } finally {
    todoModel.findByIdAndDelete = originalDelete;
  }
});
