const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { validateCreate, validateUpdate } = require('../middleware/validate');

// GET /tasks - retrieve all tasks (optional ?completed=true/false filter)
router.get('/', taskController.getAllTasks);

// POST /tasks - create a new task
router.post('/', validateCreate, taskController.createTask);

// PATCH /tasks/:id - update task (status and/or title)
router.patch('/:id', validateUpdate, taskController.updateTask);

// DELETE /tasks/:id - delete a task
router.delete('/:id', taskController.deleteTask);

module.exports = router;
