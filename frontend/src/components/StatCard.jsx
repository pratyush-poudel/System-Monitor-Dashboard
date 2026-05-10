function StatCard({ title, value, unit, status, level }) {
  return (
    <article className={`stat-card stat-card-${level}`}>
      <p className="stat-card-title">{title}</p>
      <p className="stat-card-value">
        {value}
        <span className="stat-card-unit">{unit}</span>
      </p>
      <p className={`stat-card-status stat-card-status-${level}`}>{status}</p>
    </article>
  )
}

export default StatCard
