import { ErrorType } from '../hooks/useGitHubUser';
import '../styles/ErrorState.css';

const errorConfig = {
  [ErrorType.NOT_FOUND]: {
    title: 'User Not Found',
    icon: 'user-x',
    variant: 'error',
  },
  [ErrorType.RATE_LIMITED]: {
    title: 'Rate Limited',
    icon: 'clock',
    variant: 'warning',
  },
  [ErrorType.NETWORK_ERROR]: {
    title: 'Connection Error',
    icon: 'wifi-off',
    variant: 'error',
  },
  [ErrorType.UNKNOWN]: {
    title: 'Something Went Wrong',
    icon: 'alert',
    variant: 'error',
  },
};

function ErrorIcon({ type }) {
  if (type === 'user-x') {
    return (
      <svg className="error-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <line x1="18" y1="11" x2="23" y2="6" />
        <line x1="23" y1="11" x2="18" y2="6" />
      </svg>
    );
  }
  if (type === 'clock') {
    return (
      <svg className="error-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }
  if (type === 'wifi-off') {
    return (
      <svg className="error-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="1" y1="1" x2="23" y2="23" />
        <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
        <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
        <path d="M10.71 5.05A16 16 0 0 1 22.56 9" />
        <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    );
  }
  return (
    <svg className="error-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function ErrorState({ error, onRetry }) {
  const config = errorConfig[error?.type] || errorConfig[ErrorType.UNKNOWN];

  return (
    <div
      className={`error-state ${config.variant === 'warning' ? 'error-state--warning' : ''}`}
      role="alert"
      aria-live="assertive"
    >
      <ErrorIcon type={config.icon} />
      <h2 className="error-state-title">{config.title}</h2>
      <p className="error-state-message">{error?.message}</p>
      {onRetry && (
        <button className="error-state-retry" onClick={onRetry} type="button">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="23 4 23 10 17 10" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorState;
