const express = require("express");
const { validate, errorHanlers } = require("./middleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("./controllers/tasks.controller");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("app)))");
});

app.post("/tasks", validate.validateTaskOnCreate, createTask);
app.get("/tasks/", getTasks);
app.get("/tasks/:id", getTaskById);
app.patch("/tasks/:id", validate.validateTaskOnUpdate, updateTask);
app.delete("/tasks/:id", deleteTask);

app.use(errorHanlers.validationErrorHandlers, errorHanlers.errorHandler);

module.exports = app;
