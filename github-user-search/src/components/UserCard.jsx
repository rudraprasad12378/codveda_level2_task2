import StatBadge from './StatBadge';
import { formatJoinDate } from '../utils/formatDate';
import '../styles/UserCard.css';

function UserCard({ user }) {
  return (
    <article
      className="user-card"
      aria-live="polite"
      aria-label={`Profile card for ${user.name || user.login}`}
    >
      {/* Profile header */}
      <div className="user-card-profile">
        <img
          className="user-card-avatar"
          src={user.avatar_url}
          alt={`Avatar of ${user.name || user.login}`}
          width="96"
          height="96"
          loading="eager"
        />
        <div className="user-card-identity">
          <h2 className="user-card-name">{user.name || 'No Name'}</h2>
          <p className="user-card-login">@{user.login}</p>
          {user.bio && <p className="user-card-bio">{user.bio}</p>}
          {!user.bio && (
            <p className="user-card-bio" style={{ fontStyle: 'italic' }}>
              No bio available.
            </p>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="user-card-stats" role="group" aria-label="User statistics">
        <StatBadge label="Followers" value={user.followers} />
        <StatBadge label="Following" value={user.following} />
        <StatBadge label="Repos" value={user.public_repos} />
      </div>

      {/* Meta info */}
      <div className="user-card-meta">
        <div className="user-card-meta-item">
          <svg className="user-card-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{user.location || 'Not Available'}</span>
        </div>
        <div className="user-card-meta-item">
          <svg className="user-card-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>{user.company || 'Not Available'}</span>
        </div>
        <div className="user-card-meta-item">
          <svg className="user-card-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>Joined {formatJoinDate(user.created_at)}</span>
        </div>
      </div>

      {/* Profile link */}
      <a
        className="user-card-link"
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${user.login}'s GitHub profile`}
      >
        <svg className="user-card-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
        View GitHub Profile
      </a>
    </article>
  );
}

export default UserCard;
