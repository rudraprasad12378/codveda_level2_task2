/**
 * Format an ISO date string into a human-readable "Joined Mon YYYY" format.
 * @param {string} dateString — ISO 8601 date string
 * @returns {string} Formatted date like "Joined Feb 2025"
 */
export function formatJoinDate(dateString) {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Unknown';
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return 'Unknown';
  }
}
