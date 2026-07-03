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

function phLabel(ph) {
  if (ph === null || ph === undefined) return null
  const val = Number(ph)
  if (val < 6) return 'acidic'
  if (val > 7.5) return 'alkaline'
  return 'balanced'
}

export default function BedListRow({ bed, onEdit, onDelete, deleting }) {
  return (
    <div className={`bed-row ${deleting ? 'is-deleting' : ''}`} role="row">
      <div className="bed-row-id" role="cell">
        <span className="bed-recno">#{String(bed.recno).padStart(3, '0')}</span>
      </div>

      <div className="bed-row-name" role="cell">
        <span className="bed-row-name-text">{bed.name || 'Unnamed bed'}</span>
        <span className="bed-tenant bed-tenant-inline">{bed.tenant || '—'}</span>
      </div>

      <div className="bed-row-field" role="cell">
        <span className="bed-row-field-label">Crop</span>
        {bed.croprecno ?? '—'}
      </div>

      <div className="bed-row-field" role="cell">
        <span className="bed-row-field-label">Variety</span>
        {bed.varietyrecno ?? '—'}
      </div>

      <div className="bed-row-field" role="cell">
        <span className="bed-row-field-label">Planted</span>
        {formatDate(bed.plantationdate)}
      </div>

      <div className="bed-row-field" role="cell">
        <span className="bed-row-field-label">Size</span>
        {bed.size ?? '—'} m²
      </div>

      <div className="bed-row-npk" role="cell">
        <span className="bed-row-field-label">NPK</span>
        <span className="bed-row-npk-values">
          <span className="npk-n">{bed.n ?? '—'}</span>
          <span className="npk-p">{bed.p ?? '—'}</span>
          <span className="npk-k">{bed.k ?? '—'}</span>
        </span>
      </div>

      <div className="bed-row-field" role="cell">
        <span className="bed-row-field-label">pH</span>
        {bed.ph ?? '—'}{phLabel(bed.ph) ? ` (${phLabel(bed.ph)})` : ''}
      </div>

      <div className="bed-row-actions" role="cell">
        <button className="btn btn-ghost btn-small" onClick={onEdit}>
          Edit
        </button>
        <button className="btn btn-danger-ghost btn-small" onClick={onDelete} disabled={deleting}>
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </div>
  )
}
