import React from 'react';

/**
 * Application header with logo and live task count badge.
 */
function Header({ taskCount }) {
  return (
    <header className="header" role="banner">
      <div className="container">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon" aria-hidden="true">✓</div>
            <h1 className="logo-text">Task<span>Flow</span></h1>
          </div>
          <div className="header-meta" aria-label={`${taskCount} total tasks`}>
            {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
