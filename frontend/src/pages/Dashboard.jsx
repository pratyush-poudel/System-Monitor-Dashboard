import { useEffect, useState } from 'react'
import StatCard from '../components/StatCard'
import UsageGraph from '../components/UsageGraph'
import { fetchSystemMetrics } from '../api/system'

function roundPct(value) {
  return typeof value === 'number' ? Math.round(value * 10) / 10 : value
}

function getHealthLabel(value) {
  if (typeof value !== 'number') return 'Unavailable'
  if (value < 55) return 'Healthy'
  if (value < 80) return 'Warning'
  return 'High'
}

function getPerformanceLevel(value) {
  if (typeof value !== 'number') return 'medium'
  if (value >= 80) return 'high'
  if (value >= 55) return 'medium'
  return 'good'
}

function Dashboard({ activeView }) {
  const [metrics, setMetrics] = useState(null)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState({
    cpu: [],
    ram: [],
    disk: [],
    battery: [],
  })

  useEffect(() => {
    let isMounted = true

    const loadMetrics = async () => {
      try {
        const data = await fetchSystemMetrics()
        if (!isMounted) return
        setError(null)
        setMetrics(data)
        setHistory((previous) => ({
          cpu: [...previous.cpu, roundPct(data.cpu.usage_percent)].slice(-20),
          ram: [...previous.ram, roundPct(data.ram.usage_percent)].slice(-20),
          disk: [...previous.disk, roundPct(data.disk.usage_percent)].slice(-20),
          battery:
            data.battery.available === false
              ? previous.battery
              : [...previous.battery, roundPct(data.battery.percent)].slice(-20),
        }))
      } catch (e) {
        if (!isMounted) return
        setError(e instanceof Error ? e.message : 'Failed to load metrics')
        setMetrics(null)
      }
    }

    const timerId = setTimeout(loadMetrics, 0)
    const intervalId = setInterval(loadMetrics, 3000)

    return () => {
      isMounted = false
      clearTimeout(timerId)
      clearInterval(intervalId)
    }
  }, [])

  let stats = []
  let detailCards = []

  if (metrics) {
    const bat = metrics.battery
    const batteryValue =
      bat.available === false ? '—' : roundPct(bat.percent)
    const batteryUnit = bat.available === false ? '' : '%'
    const batteryStatus =
      bat.available === false
        ? bat.status ?? 'Unavailable'
        : bat.plugged_in
          ? 'Plugged in'
          : 'On battery'

    stats = [
      {
        title: 'CPU Usage',
        value: roundPct(metrics.cpu.usage_percent),
        unit: '%',
        status: getHealthLabel(metrics.cpu.usage_percent),
        level: getPerformanceLevel(metrics.cpu.usage_percent),
      },
      {
        title: 'RAM Usage',
        value: roundPct(metrics.ram.usage_percent),
        unit: '%',
        status: getHealthLabel(metrics.ram.usage_percent),
        level: getPerformanceLevel(metrics.ram.usage_percent),
      },
      {
        title: 'Disk Usage',
        value: roundPct(metrics.disk.usage_percent),
        unit: '%',
        status: getHealthLabel(metrics.disk.usage_percent),
        level: getPerformanceLevel(metrics.disk.usage_percent),
      },
      {
        title: 'Battery Status',
        value: batteryValue,
        unit: batteryUnit,
        status: batteryStatus,
        level:
          bat.available === false
            ? 'medium'
            : bat.percent < 30
              ? 'high'
              : bat.percent < 60
                ? 'medium'
                : 'good',
      },
    ]

    detailCards = [
      {
        label: 'CPU Cores',
        value: metrics.cpu.cores ?? 'N/A',
      },
      {
        label: 'RAM Used',
        value: `${metrics.ram.used_gb} / ${metrics.ram.total_gb} GB`,
      },
      {
        label: 'Disk Used',
        value: `${metrics.disk.used_gb} / ${metrics.disk.total_gb} GB`,
      },
      {
        label: 'System Status',
        value: getHealthLabel(metrics.cpu.usage_percent),
      },
    ]
  }

  const currentViewStats = {
    Overview: stats,
    Performance: stats.filter((stat) => stat.title.includes('CPU') || stat.title.includes('RAM')),
    Storage: stats.filter((stat) => stat.title.includes('Disk')),
    Power: stats.filter((stat) => stat.title.includes('Battery')),
    Settings: [],
  }

  const displayedStats = currentViewStats[activeView] ?? stats
  const graphs = [
    { title: 'CPU Trend', values: history.cpu, tone: getPerformanceLevel(metrics?.cpu?.usage_percent) },
    { title: 'RAM Trend', values: history.ram, tone: getPerformanceLevel(metrics?.ram?.usage_percent) },
    { title: 'Disk Trend', values: history.disk, tone: getPerformanceLevel(metrics?.disk?.usage_percent) },
    {
      title: 'Battery Trend',
      values: history.battery,
      tone: metrics?.battery?.available === false ? 'medium' : metrics?.battery?.percent < 30 ? 'high' : 'good',
    },
  ]

  return (
    <main className="dashboard-main">
      <section className="dashboard-header">
        <h2>{activeView}</h2>
        <p>
          {error
            ? `Could not reach API: ${error}`
            : metrics
              ? 'Live data from FastAPI (refreshes every 3 seconds)'
              : 'Loading metrics…'}
        </p>
      </section>

      {activeView === 'Settings' ? (
        <section className="empty-state">
          <h3>Settings Panel</h3>
          <p>Configuration controls can be added here in the next step.</p>
        </section>
      ) : (
        <>
          <section className="stats-grid">
            {displayedStats.map((stat) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                unit={stat.unit}
                status={stat.status}
                level={stat.level}
              />
            ))}
          </section>
          <section className="graphs-grid">
            {graphs.map((graph) => (
              <UsageGraph key={graph.title} title={graph.title} values={graph.values} tone={graph.tone} />
            ))}
          </section>
          <section className="details-grid">
            {detailCards.map((detail) => (
              <article key={detail.label} className="detail-card">
                <p className="detail-label">{detail.label}</p>
                <p className="detail-value">{detail.value}</p>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  )
}

export default Dashboard
