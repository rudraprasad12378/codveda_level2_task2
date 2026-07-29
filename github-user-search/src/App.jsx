import { useCallback } from 'react';
import { useGitHubUser } from './hooks/useGitHubUser';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import UserCardSkeleton from './components/UserCardSkeleton';
import EmptyState from './components/EmptyState';
import ErrorState from './components/ErrorState';
import './styles/App.css';

function App() {
  const { user, loading, error, search, debouncedSearch, clearResults } =
    useGitHubUser();

  const handleSearch = useCallback(
    (username) => {
      search(username);
    },
    [search]
  );

  const handleInputChange = useCallback(
    (value) => {
      if (!value.trim()) {
        clearResults();
      } else {
        debouncedSearch(value);
      }
    },
    [clearResults, debouncedSearch]
  );

  const handleRetry = useCallback(() => {
    // Re-trigger last search via the input value isn't available here,
    // so we simply clear the error and let the user search again
    clearResults();
  }, [clearResults]);

  const showEmptyState = !user && !loading && !error;

  return (
    <div className="app">
      <Header />

      <div className="app-content">
        <SearchBar
          onSearch={handleSearch}
          onInputChange={handleInputChange}
          loading={loading}
        />

        {loading && <UserCardSkeleton />}
        {error && <ErrorState error={error} onRetry={handleRetry} />}
        {user && !loading && <UserCard user={user} />}
        {showEmptyState && <EmptyState />}
      </div>

      <footer className="app-footer">
        <p className="app-footer-text">
          Powered by the{' '}
          <a
            className="app-footer-link"
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;