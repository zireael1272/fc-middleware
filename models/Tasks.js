const { v4: uuidv4 } = require("uuid");

const tasksDB = [
  {
    id: "0",
    body: "task",
    deadline: "2026-12-13",
    isDone: false,
  },
];

class TasksDB {
  constructor(tasks = []) {
    this.tasks = [...tasks];
  }

  createTask(newTask) {
    this.tasks.push({ ...newTask, id: uuidv4(), isDone: false });
    return this.tasks[this.tasks.length - 1];
  }

  getTasks() {
    return [...this.tasks];
  }

  getTaskById(id) {
    const foundTaskIndex = this.tasks.findIndex((t) => t.id === id);
    return foundTaskIndex === -1 ? null : this.tasks[foundTaskIndex];
  }

  updateTask(id, values) {
    const foundTaskIndex = this.tasks.findIndex((t) => t.id === id);
    if (foundTaskIndex !== -1) {
      this.tasks[foundTaskIndex] = {
        ...this.tasks[foundTaskIndex],
        ...values,
      };
    }

    return foundTaskIndex === -1 ? null : this.tasks[foundTaskIndex];
  }

  deleteTask(id) {
    const foundTaskIndex = this.tasks.findIndex((t) => t.id === id);

    return foundTaskIndex === -1 ? null : this.tasks.splice(foundTaskIndex, 1);
  }
}

const tasksDBInstance = new TasksDB(tasksDB);

module.exports = tasksDBInstance;
