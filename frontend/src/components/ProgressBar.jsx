import React from 'react';

/**
 * Animated progress bar showing task completion percentage.
 */
function ProgressBar({ total, completed }) {
  if (total === 0) return null;
  const pct = Math.round((completed / total) * 100);

  return (
    <div className="progress-section" aria-label={`${pct}% of tasks complete`}>
      <div className="progress-header">
        <span>Progress</span>
        <span>{pct}%</span>
      </div>
      <div className="progress-bar-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
