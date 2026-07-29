import { useState, useRef, useEffect, useCallback } from 'react';
import axios from 'axios';

/**
 * Error types for contextual error messaging.
 */
export const ErrorType = {
  NOT_FOUND: 'NOT_FOUND',
  RATE_LIMITED: 'RATE_LIMITED',
  NETWORK_ERROR: 'NETWORK_ERROR',
  UNKNOWN: 'UNKNOWN',
};

/**
 * Custom hook for fetching GitHub user profiles.
 *
 * Features:
 * - Debounced auto-search (700ms)
 * - AbortController for request cancellation
 * - Typed error handling
 * - Request deduplication
 * - Input trimming
 *
 * @returns {{ user, loading, error, search, clearResults }}
 */
export function useGitHubUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // { type: ErrorType, message: string } | null

  const abortControllerRef = useRef(null);
  const lastSearchedRef = useRef('');
  const debounceTimerRef = useRef(null);
  const userRef = useRef(null);

  /**
   * Classify an axios error into a typed error object.
   */
  const classifyError = useCallback((err) => {
    if (axios.isCancel(err)) return null; // Request was cancelled — not an error
    if (err.name === 'AbortError' || err.name === 'CanceledError') return null; // AbortController signal

    if (err.response) {
      const status = err.response.status;
      if (status === 404) {
        return { type: ErrorType.NOT_FOUND, message: 'No user found with that username.' };
      }
      if (status === 403) {
        return { type: ErrorType.RATE_LIMITED, message: 'API rate limit exceeded. Please wait a moment and try again.' };
      }
      return { type: ErrorType.UNKNOWN, message: 'Something went wrong. Please try again.' };
    }

    if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
      return { type: ErrorType.NETWORK_ERROR, message: 'Request timed out. Please check your connection.' };
    }

    if (!err.response) {
      return { type: ErrorType.NETWORK_ERROR, message: 'Network error. Please check your connection.' };
    }

    return { type: ErrorType.UNKNOWN, message: 'An unexpected error occurred.' };
  }, []);

  /**
   * Fetch a GitHub user by username.
   */
  const fetchUser = useCallback(async (username) => {
    const trimmed = username.trim();
    if (!trimmed) return;

    // Cancel any in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Skip if same as last successful search
    if (trimmed.toLowerCase() === lastSearchedRef.current.toLowerCase() && userRef.current) {
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(
        `https://api.github.com/users/${encodeURIComponent(trimmed)}`,
        {
          signal: controller.signal,
          timeout: 10000,
        }
      );
      userRef.current = res.data;
      setUser(res.data);
      lastSearchedRef.current = trimmed;
    } catch (err) {
      const classified = classifyError(err);
      if (classified) {
        userRef.current = null;
        setUser(null);
        setError(classified);
        lastSearchedRef.current = '';
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [classifyError]);

  /**
   * Debounced search — called when the input changes.
   */
  const debouncedSearch = useCallback((username) => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    const trimmed = username.trim();
    if (!trimmed) {
      userRef.current = null;
      setUser(null);
      setError(null);
      lastSearchedRef.current = '';
      return;
    }

    debounceTimerRef.current = setTimeout(() => {
      fetchUser(trimmed);
    }, 700);
  }, [fetchUser]);

  /**
   * Immediate search — called on Enter or button click.
   */
  const search = useCallback((username) => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    fetchUser(username);
  }, [fetchUser]);

  /**
   * Clear all results and errors.
   */
  const clearResults = useCallback(() => {
    userRef.current = null;
    setUser(null);
    setError(null);
    lastSearchedRef.current = '';
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return { user, loading, error, search, debouncedSearch, clearResults };
}
