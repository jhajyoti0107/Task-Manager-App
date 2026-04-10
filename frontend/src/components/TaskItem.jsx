import React, { useState, useRef, useEffect } from 'react';
import { formatDate } from '../utils/formatDate';

/**
 * A single task row with:
 *   - custom checkbox to toggle completed
 *   - inline edit on clicking the edit icon (or double-clicking the title)
 *   - delete button
 *   - relative created-at timestamp
 */
function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  // Focus input when entering edit mode
  useEffect(() => {
    if (editing) {
      inputRef.current?.select();
    }
  }, [editing]);

  const handleToggle = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await onToggle(task.id, !task.completed);
    } finally {
      setBusy(false);
    }
  };

  const handleEditSubmit = async () => {
    const trimmed = editValue.trim();
    if (!trimmed || trimmed === task.title) {
      setEditing(false);
      setEditValue(task.title);
      return;
    }
    if (trimmed.length > 200) {
      setEditValue(task.title);
      setEditing(false);
      return;
    }
    setBusy(true);
    try {
      await onEdit(task.id, trimmed);
    } finally {
      setEditing(false);
      setBusy(false);
    }
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') {
      setEditing(false);
      setEditValue(task.title);
    }
  };

  const handleDelete = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await onDelete(task.id);
    } finally {
      setBusy(false);
    }
  };

  return (
    <li
      className={`task-item${task.completed ? ' completed' : ''}`}
      role="listitem"
      aria-label={`Task: ${task.title}${task.completed ? ' (completed)' : ''}`}
    >
      {/* Custom checkbox */}
      <div className="checkbox-wrapper">
        <input
          id={`task-check-${task.id}`}
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          disabled={busy}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <div className="checkbox-visual" aria-hidden="true" />
      </div>

      {/* Content: title / edit input */}
      <div className="task-content">
        {editing ? (
          <input
            ref={inputRef}
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={handleEditKeyDown}
            maxLength={201}
            aria-label="Edit task title"
          />
        ) : (
          <p
            className="task-title"
            onDoubleClick={() => { if (!task.completed) setEditing(true); }}
            title={task.title}
          >
            {task.title}
          </p>
        )}
        <p className="task-meta">{formatDate(task.createdAt)}</p>
      </div>

      {/* Actions: edit + delete */}
      <div className="task-actions" role="group" aria-label="Task actions">
        {!task.completed && !editing && (
          <button
            className="btn btn-ghost btn-icon btn-sm"
            onClick={() => setEditing(true)}
            disabled={busy}
            aria-label={`Edit task: ${task.title}`}
            title="Edit title"
          >
            ✎
          </button>
        )}
        <button
          className="btn btn-danger btn-icon"
          onClick={handleDelete}
          disabled={busy}
          aria-label={`Delete task: ${task.title}`}
          title="Delete task"
        >
          ✕
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
