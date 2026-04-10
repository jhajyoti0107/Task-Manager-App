const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

/**
 * Load tasks from the JSON file (persistence layer).
 * Falls back to an empty array if the file does not exist or is malformed.
 */
function loadTasks() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load tasks from disk:', err.message);
  }
  return [];
}

/**
 * Persist tasks array to the JSON file.
 */
function saveTasks(tasks) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save tasks to disk:', err.message);
  }
}

// In-memory store (initialized from disk on startup)
let tasks = loadTasks();

/**
 * Return all tasks, with optional filter by completed status.
 * @param {boolean|undefined} completed - filter by completed status
 */
function getAll(completed) {
  if (completed === undefined) return [...tasks];
  return tasks.filter((t) => t.completed === completed);
}

/**
 * Find a single task by id.
 */
function findById(id) {
  return tasks.find((t) => t.id === id) || null;
}

/**
 * Create a new task with the given title.
 * @param {string} title
 * @returns {object} newly created task
 */
function create(title) {
  const task = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  saveTasks(tasks);
  return task;
}

/**
 * Update a task's completed status and/or title.
 * @param {string} id
 * @param {object} updates - { completed?, title? }
 * @returns {object|null} updated task or null if not found
 */
function update(id, updates) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;

  if (typeof updates.completed === 'boolean') {
    tasks[index].completed = updates.completed;
  }
  if (typeof updates.title === 'string' && updates.title.trim().length > 0) {
    tasks[index].title = updates.title.trim();
  }

  saveTasks(tasks);
  return { ...tasks[index] };
}

/**
 * Delete a task by id.
 * @returns {boolean} true if deleted, false if not found
 */
function remove(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  saveTasks(tasks);
  return true;
}

module.exports = { getAll, findById, create, update, remove };
