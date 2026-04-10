const taskModel = require('../models/taskModel');

/**
 * GET /tasks
 * Query params: ?completed=true|false  (optional filter)
 */
const getAllTasks = (req, res) => {
  try {
    let completed;
    if (req.query.completed !== undefined) {
      completed = req.query.completed === 'true';
    }
    const tasks = taskModel.getAll(completed);
    return res.status(200).json({ success: true, data: tasks, count: tasks.length });
  } catch (err) {
    console.error('getAllTasks error:', err);
    return res.status(500).json({ success: false, error: 'Failed to retrieve tasks' });
  }
};

/**
 * POST /tasks
 * Body: { title: string }
 */
const createTask = (req, res) => {
  try {
    const { title } = req.body;
    const task = taskModel.create(title);
    return res.status(201).json({ success: true, data: task });
  } catch (err) {
    console.error('createTask error:', err);
    return res.status(500).json({ success: false, error: 'Failed to create task' });
  }
};

/**
 * PATCH /tasks/:id
 * Body: { completed?: boolean, title?: string }
 */
const updateTask = (req, res) => {
  try {
    const { id } = req.params;
    const updates = {};

    if (typeof req.body.completed === 'boolean') {
      updates.completed = req.body.completed;
    }
    if (typeof req.body.title === 'string') {
      updates.title = req.body.title;
    }

    const updated = taskModel.update(id, updates);
    if (!updated) {
      return res.status(404).json({ success: false, error: `Task with id '${id}' not found` });
    }
    return res.status(200).json({ success: true, data: updated });
  } catch (err) {
    console.error('updateTask error:', err);
    return res.status(500).json({ success: false, error: 'Failed to update task' });
  }
};

/**
 * DELETE /tasks/:id
 */
const deleteTask = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = taskModel.remove(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: `Task with id '${id}' not found` });
    }
    return res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (err) {
    console.error('deleteTask error:', err);
    return res.status(500).json({ success: false, error: 'Failed to delete task' });
  }
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };
