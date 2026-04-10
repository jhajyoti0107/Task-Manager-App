import React from 'react';
import TaskItem from './TaskItem';

/**
 * Renders the full list of tasks, or appropriate empty/error/loading states.
 */
function TaskList({ tasks, loading, error, filter, onToggle, onDelete, onEdit }) {
  if (loading) {
    return (
      <div className="task-list" aria-busy="true" aria-label="Loading tasks">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton skeleton-task" role="presentation" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container" role="alert">
        <div className="state-icon">⚠</div>
        <p className="state-title">Failed to load tasks</p>
        <p className="state-desc">{error}</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    const isEmpty = filter === 'all';
    return (
      <div className="state-container" role="status">
        <div className="state-icon">{isEmpty ? '📋' : '🎉'}</div>
        <p className="state-title">
          {isEmpty ? 'No tasks yet' : `No ${filter} tasks`}
        </p>
        <p className="state-desc">
          {isEmpty
            ? 'Add your first task using the form above.'
            : `Switch the filter to see other tasks.`}
        </p>
      </div>
    );
  }

  return (
    <ul className="task-list" role="list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TaskList;
