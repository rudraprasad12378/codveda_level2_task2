import '../styles/StatBadge.css';

function StatBadge({ label, value }) {
  return (
    <div className="stat-badge">
      <span className="stat-badge-value">{value?.toLocaleString() ?? 0}</span>
      <span className="stat-badge-label">{label}</span>
    </div>
  );
}

export default StatBadge;
