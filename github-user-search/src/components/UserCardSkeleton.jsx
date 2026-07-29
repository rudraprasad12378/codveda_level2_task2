import '../styles/UserCardSkeleton.css';

function UserCardSkeleton() {
  return (
    <div
      className="skeleton"
      role="status"
      aria-label="Loading user profile"
      aria-busy="true"
    >
      <div className="skeleton-profile">
        <div className="skeleton-bone skeleton-avatar" />
        <div className="skeleton-lines">
          <div className="skeleton-bone skeleton-line-lg" />
          <div className="skeleton-bone skeleton-line-sm" />
          <div className="skeleton-bone skeleton-line-md" />
        </div>
      </div>
      <div className="skeleton-stats">
        <div className="skeleton-bone skeleton-stat" />
        <div className="skeleton-bone skeleton-stat" />
        <div className="skeleton-bone skeleton-stat" />
      </div>
      <div className="skeleton-meta">
        <div className="skeleton-bone skeleton-meta-line" />
        <div className="skeleton-bone skeleton-meta-line" />
        <div className="skeleton-bone skeleton-meta-line" />
      </div>
      <span className="sr-only">Loading profile data…</span>
    </div>
  );
}

export default UserCardSkeleton;
