import '../styles/EmptyState.css';

function EmptyState() {
  return (
    <div className="empty-state" aria-label="No search results yet">
      <svg
        className="empty-state-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <line x1="20" y1="8" x2="20" y2="14" />
        <line x1="23" y1="11" x2="17" y2="11" />
      </svg>
      <h2 className="empty-state-title">Search for a user</h2>
      <p className="empty-state-description">
        Enter a GitHub username above to explore their profile, repositories,
        and more.
      </p>
    </div>
  );
}

export default EmptyState;
