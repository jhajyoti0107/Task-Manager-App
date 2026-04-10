import { useState, useCallback } from 'react';

/**
 * Custom hook for managing toast notifications.
 * Returns { toasts, showToast } where showToast(message, type) adds a timed toast.
 */
export function useToast() {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  return { toasts, showToast };
}
