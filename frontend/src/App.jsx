import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import ProgressBar from './components/ProgressBar';
import ToastContainer from './components/ToastContainer';
import { fetchTasks, createTask, updateTask, deleteTask } from './services/taskService';
import { useToast } from './hooks/useToast';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { toasts, showToast } = useToast();

  // ── Load tasks on mount and when filter changes ──
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchTasks(filter);
      setTasks(res.data);
    } catch (err) {
      setError(err.message || 'Could not load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ── Derived counts (always from the full set) ──
  const totalCompleted = tasks.filter((t) => t.completed).length;
  // When filtering, we still want the global count for the header badge.
  // So we track allTasks separately only when not filtering.
  const displayCount = filter === 'all' ? tasks.length : tasks.length;

  // ── CRUD handlers ──
  const handleAdd = async (title) => {
    try {
      const res = await createTask(title);
      showToast('Task added!', 'success');
      // Reload to reflect the new task in the current filtered view
      await loadTasks();
    } catch (err) {
      showToast(err.message || 'Failed to add task.', 'error');
      throw err; // re-throw so TaskForm can reset submitting state
    }
  };

  const handleToggle = async (id, completed) => {
    // Optimistic update
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed } : t)));
    try {
      await updateTask(id, { completed });
      showToast(completed ? 'Task completed! 🎉' : 'Task reopened.', 'success');
      // Reload to handle filter visibility change
      await loadTasks();
    } catch (err) {
      // Rollback
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t)));
      showToast(err.message || 'Failed to update task.', 'error');
    }
  };

  const handleEdit = async (id, newTitle) => {
    const original = tasks.find((t) => t.id === id)?.title;
    // Optimistic
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
    try {
      await updateTask(id, { title: newTitle });
      showToast('Task updated.', 'success');
    } catch (err) {
      // Rollback
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title: original } : t)));
      showToast(err.message || 'Failed to update task.', 'error');
    }
  };

  const handleDelete = async (id) => {
    const snapshot = [...tasks];
    // Optimistic
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await deleteTask(id);
      showToast('Task deleted.', 'success');
    } catch (err) {
      setTasks(snapshot);
      showToast(err.message || 'Failed to delete task.', 'error');
    }
  };

  // ── Total tasks for header (from current result set) ──
  const allTotal = filter === 'all' ? tasks.length : tasks.length;
  const allCompleted = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <Header taskCount={tasks.length} />

      <main className="main" role="main">
        <div className="container">
          {/* Task creation form */}
          <TaskForm onAdd={handleAdd} loading={loading} />

          {/* Progress bar */}
          {!loading && !error && (
            <ProgressBar
              total={tasks.length}
              completed={tasks.filter((t) => t.completed).length}
            />
          )}

          {/* Filter tabs + count */}
          <FilterBar
            filter={filter}
            onChange={setFilter}
            total={tasks.length}
            completed={tasks.filter((t) => t.completed).length}
          />

          {/* Task list with states */}
          <TaskList
            tasks={tasks}
            loading={loading}
            error={error}
            filter={filter}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </div>
      </main>

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default App;
