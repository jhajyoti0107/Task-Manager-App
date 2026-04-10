import React, { useState, useRef } from 'react';

const MAX_TITLE = 200;

/**
 * Form for creating new tasks.
 * Handles local validation before calling onAdd.
 * Shows inline error and character count.
 */
function TaskForm({ onAdd, loading }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef(null);

  const validate = (value) => {
    if (!value.trim()) return 'Task title is required.';
    if (value.trim().length > MAX_TITLE) return `Title cannot exceed ${MAX_TITLE} characters.`;
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate(title);
    if (msg) { setError(msg); return; }
    setError('');
    setSubmitting(true);
    try {
      await onAdd(title.trim());
      setTitle('');
      inputRef.current?.focus();
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setTitle(e.target.value);
    if (error) setError(validate(e.target.value));
  };

  return (
    <section className="card" aria-label="Add new task">
      <p className="card-title">New Task</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="task-title-input">Task title</label>
            <input
              id="task-title-input"
              ref={inputRef}
              type="text"
              className={`form-input${error ? ' error' : ''}`}
              placeholder="What needs to be done?"
              value={title}
              onChange={handleChange}
              maxLength={MAX_TITLE + 1}
              aria-describedby={error ? 'task-title-error' : undefined}
              aria-invalid={!!error}
              disabled={submitting || loading}
              autoComplete="off"
            />
            {error && (
              <span id="task-title-error" className="form-error" role="alert">
                ⚠ {error}
              </span>
            )}
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting || loading}
            aria-label="Add task"
          >
            {submitting ? '…Adding' : '+ Add Task'}
          </button>
        </div>
        <div style={{ marginTop: '6px', fontSize: '0.75rem', color: 'var(--clr-text-muted)', textAlign: 'right' }}>
          {title.length}/{MAX_TITLE}
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
