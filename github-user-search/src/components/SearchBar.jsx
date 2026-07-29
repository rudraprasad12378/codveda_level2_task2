import { useState } from 'react';
import '../styles/SearchBar.css';

function SearchBar({ onSearch, onInputChange, loading }) {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    if (onInputChange) {
      onInputChange(newValue);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed && !loading) {
      onSearch(trimmed);
    }
  };

  return (
    <form
      className="search-form"
      role="search"
      onSubmit={handleSubmit}
      aria-label="Search GitHub users"
    >
      <svg
        className="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <label htmlFor="github-search-input" className="sr-only">
        GitHub username
      </label>
      <input
        id="github-search-input"
        className="search-input"
        type="text"
        placeholder="Search GitHub username..."
        value={value}
        onChange={handleChange}
        autoComplete="off"
        spellCheck="false"
        aria-describedby="search-hint"
        disabled={false}
      />
      <span id="search-hint" className="sr-only">
        Type a GitHub username and press Enter or click Search
      </span>
      <button
        type="submit"
        className="search-button"
        disabled={loading || !value.trim()}
        aria-label={loading ? 'Searching...' : 'Search'}
      >
        {loading && <span className="search-spinner" aria-hidden="true" />}
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}

export default SearchBar;
