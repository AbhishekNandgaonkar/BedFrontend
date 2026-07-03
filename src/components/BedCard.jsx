function nutrientPercent(value, max) {
  if (value === null || value === undefined) return 0
  return Math.max(2, Math.min(100, (value / max) * 100))
}

function phPosition(ph) {
  // pH scale 0-14, clamp display between 3 and 10 (realistic soil range)
  if (ph === null || ph === undefined) return null
  const clamped = Math.max(3, Math.min(10, Number(ph)))
  return ((clamped - 3) / 7) * 100
}

function phLabel(ph) {
  if (ph === null || ph === undefined) return 'No reading'
  const val = Number(ph)
  if (val < 6) return 'Acidic'
  if (val > 7.5) return 'Alkaline'
  return 'Balanced'
}

function formatDate(intDate) {
  if (!intDate) return '—'
  const str = String(intDate)
  if (str.length === 8) {
    const year = str.slice(0, 4)
    const month = str.slice(4, 6)
    const day = str.slice(6, 8)
    return `${day}/${month}/${year}`
  }
  return str
}

export default function BedCard({ bed, onEdit, onDelete, deleting }) {
  const phPos = phPosition(bed.ph)

  return (
    <article className={`bed-card ${deleting ? 'is-deleting' : ''}`}>
      <div className="bed-card-head">
        <div>
          <span className="bed-recno">#{String(bed.recno).padStart(3, '0')}</span>
          <h3 className="bed-name">{bed.name || 'Unnamed bed'}</h3>
        </div>
        <span className="bed-tenant">{bed.tenant || '—'}</span>
      </div>

      <dl className="bed-meta">
        <div>
          <dt>Crop</dt>
          <dd>{bed.croprecno ?? '—'}</dd>
        </div>
        <div>
          <dt>Variety</dt>
          <dd>{bed.varietyrecno ?? '—'}</dd>
        </div>
        <div>
          <dt>Planted</dt>
          <dd>{formatDate(bed.plantationdate)}</dd>
        </div>
        <div>
          <dt>Size</dt>
          <dd>{bed.size ?? '—'} m²</dd>
        </div>
      </dl>

      {/* Signature element: soil-test strip styled NPK readout */}
      <div className="npk-strip" aria-label="Nutrient levels">
        <div className="npk-row">
          <span className="npk-label npk-n">N</span>
          <div className="npk-track">
            <div className="npk-fill npk-fill-n" style={{ width: `${nutrientPercent(bed.n, 200)}%` }} />
          </div>
          <span className="npk-value">{bed.n ?? '—'}</span>
        </div>
        <div className="npk-row">
          <span className="npk-label npk-p">P</span>
          <div className="npk-track">
            <div className="npk-fill npk-fill-p" style={{ width: `${nutrientPercent(bed.p, 200)}%` }} />
          </div>
          <span className="npk-value">{bed.p ?? '—'}</span>
        </div>
        <div className="npk-row">
          <span className="npk-label npk-k">K</span>
          <div className="npk-track">
            <div className="npk-fill npk-fill-k" style={{ width: `${nutrientPercent(bed.k, 200)}%` }} />
          </div>
          <span className="npk-value">{bed.k ?? '—'}</span>
        </div>
      </div>

      <div className="ph-gauge">
        <div className="ph-gauge-label">
          <span>Soil pH</span>
          <span className="ph-gauge-reading">{bed.ph ?? '—'} · {phLabel(bed.ph)}</span>
        </div>
        <div className="ph-gauge-track">
          <div className="ph-gauge-zone ph-zone-acidic" />
          <div className="ph-gauge-zone ph-zone-balanced" />
          <div className="ph-gauge-zone ph-zone-alkaline" />
          {phPos !== null && (
            <div className="ph-gauge-marker" style={{ left: `${phPos}%` }} />
          )}
        </div>
      </div>

      {bed.details && <p className="bed-details">{bed.details}</p>}

      <div className="bed-card-actions">
        <button className="btn btn-ghost btn-small" onClick={onEdit}>
          Edit
        </button>
        <button className="btn btn-danger-ghost btn-small" onClick={onDelete} disabled={deleting}>
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </article>
  )
}
