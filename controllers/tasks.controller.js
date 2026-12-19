const { TaskDB } = require('../models')

module.exports.createTask = (req, res) => {
  const createTask = TaskDB.createTask(req.body)
  res.status(201).send(createTask)
}

module.exports.getTasks = (req, res) => {
  const tasks = TaskDB.getTasks()
  res.status(200).send(tasks)
}

module.exports.getTaskById = (req, res) => {
  const foundTask = TaskDB.getTaskById(req.params.id)

  if (foundTask) {
    res.status(200).send(foundTask)
  } else {
    res.status(404).send('Task not found')
  }
}

module.exports.updateTask = (req, res) => {
  const {
    params: { id },
    body
  } = req

  const updatedTask = TaskDB.updateTask(id, body)
  if (updatedTask) {
    return res.status(200).send(updatedTask)
  } else {
    return res.status(404).send('Task not found')
  }
}

module.exports.deleteTask = (req, res) => {
  const {
    params: { id },
    body
  } = req

  const deletedTask = TaskDB.deleteTask(id)
  if (deletedTask) {
    return res.status(200).send()
  } else {
    return res.status(404).send('Task not found')
  }
}
