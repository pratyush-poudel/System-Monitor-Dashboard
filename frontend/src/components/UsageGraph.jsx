function buildPolyline(values, width, height, maxValue = 100) {
  if (!values.length) return ''
  if (values.length === 1) return `0,${height}`

  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width
      const normalized = Math.max(0, Math.min(value, maxValue)) / maxValue
      const y = height - normalized * height
      return `${x},${y}`
    })
    .join(' ')
}

function UsageGraph({ title, values, tone }) {
  const width = 300
  const height = 96
  const polylinePoints = buildPolyline(values, width, height)
  const latest = values.at(-1) ?? 0

  return (
    <article className={`usage-graph usage-graph-${tone}`}>
      <div className="usage-graph-head">
        <h3>{title}</h3>
        <span>{latest.toFixed(1)}%</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="usage-graph-svg" role="img" aria-label={title}>
        <polyline points={polylinePoints} className="usage-graph-line" />
      </svg>
    </article>
  )
}

export default UsageGraph
