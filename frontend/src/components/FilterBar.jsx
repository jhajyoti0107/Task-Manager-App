import React from 'react';

const FILTERS = [
  { key: 'all',       label: 'All' },
  { key: 'active',    label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

/**
 * Filter tabs + task count summary badge.
 */
function FilterBar({ filter, onChange, total, completed }) {
  return (
    <div className="filter-bar">
      <nav className="filter-tabs" role="tablist" aria-label="Filter tasks">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            id={`filter-tab-${key}`}
            role="tab"
            aria-selected={filter === key}
            className={`filter-tab${filter === key ? ' active' : ''}`}
            onClick={() => onChange(key)}
          >
            {label}
          </button>
        ))}
      </nav>
      <span className="task-count-badge" role="status" aria-live="polite">
        {completed}/{total} done
      </span>
    </div>
  );
}

export default FilterBar;
