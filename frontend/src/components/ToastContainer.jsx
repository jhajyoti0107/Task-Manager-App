import React from 'react';

/**
 * Fixed bottom-right toast notification container.
 */
function ToastContainer({ toasts }) {
  if (toasts.length === 0) return null;
  return (
    <div className="toast-container" aria-live="polite" aria-label="Notifications">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`} role="status">
          <div className="toast-dot" aria-hidden="true" />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
