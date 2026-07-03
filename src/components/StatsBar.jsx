function average(values) {
  const nums = values.filter((v) => v !== null && v !== undefined && !Number.isNaN(Number(v)))
  if (nums.length === 0) return null
  const sum = nums.reduce((a, b) => a + Number(b), 0)
  return sum / nums.length
}

export default function StatsBar({ beds, loading }) {
  const totalBeds = beds.length
  const totalArea = beds.reduce((sum, b) => sum + (Number(b.size) || 0), 0)
  const avgPh = average(beds.map((b) => b.ph))
  const tenants = new Set(beds.map((b) => b.tenant).filter(Boolean)).size

  return (
    <section className="stats-bar" aria-label="Summary statistics">
      <div className="stat-tile">
        <span className="stat-value">{loading ? '—' : totalBeds}</span>
        <span className="stat-label">Beds tracked</span>
      </div>
      <div className="stat-tile">
        <span className="stat-value">{loading ? '—' : totalArea.toLocaleString()}</span>
        <span className="stat-label">Total area (m²)</span>
      </div>
      <div className="stat-tile">
        <span className="stat-value">{loading || avgPh === null ? '—' : avgPh.toFixed(1)}</span>
        <span className="stat-label">Average soil pH</span>
      </div>
      <div className="stat-tile">
        <span className="stat-value">{loading ? '—' : tenants}</span>
        <span className="stat-label">Active tenants</span>
      </div>
    </section>
  )
}
