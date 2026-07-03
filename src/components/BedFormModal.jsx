import { useState, useEffect, useRef } from 'react'

// API stores plantationdate as an 8-digit integer, yyyymmdd (e.g. 20260629).
// The HTML <input type="date"> needs ISO format, yyyy-mm-dd.
function yyyymmddToIso(value) {
  const str = String(value ?? '').trim()
  if (str.length !== 8) return ''
  return `${str.slice(0, 4)}-${str.slice(4, 6)}-${str.slice(6, 8)}`
}

function isoToYyyymmdd(value) {
  const str = String(value ?? '').trim()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return ''
  return str.replace(/-/g, '')
}

const emptyForm = {
  name: '',
  size: '',
  croprecno: '',
  varietyrecno: '',
  plantationdate: '',
  n: '',
  p: '',
  k: '',
  ph: '',
  plantdistance: '',
  details: '',
  seedsapling: '',
  tenant: '',
}

function bedToForm(bed) {
  if (!bed) return emptyForm
  const form = {}
  for (const key of Object.keys(emptyForm)) {
    const value = bed[key]
    if (key === 'plantationdate') {
      form[key] = yyyymmddToIso(value)
    } else {
      form[key] = value === null || value === undefined ? '' : String(value)
    }
  }
  return form
}

function formToPayload(form) {
  const intFields = ['size', 'croprecno', 'varietyrecno', 'plantationdate', 'n', 'p', 'k', 'plantdistance']
  const payload = {}
  for (const key of Object.keys(form)) {
    let raw = form[key].trim()
    if (key === 'plantationdate') {
      raw = isoToYyyymmdd(raw)
    }
    if (raw === '') {
      payload[key] = null
    } else if (intFields.includes(key)) {
      payload[key] = parseInt(raw, 10)
    } else if (key === 'ph') {
      payload[key] = parseFloat(raw)
    } else {
      payload[key] = raw
    }
  }
  return payload
}

export default function BedFormModal({ mode, initialBed, onSubmit, onClose }) {
  const [form, setForm] = useState(() => bedToForm(initialBed))
  const [submitting, setSubmitting] = useState(false)
  const [validationError, setValidationError] = useState(null)
  const firstFieldRef = useRef(null)

  useEffect(() => {
    firstFieldRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setValidationError(null)

    if (form.ph.trim() !== '' && Number.isNaN(parseFloat(form.ph))) {
      setValidationError('pH must be a number, e.g. 6.5')
      return
    }

    setSubmitting(true)
    try {
      await onSubmit(formToPayload(form))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head">
          <h2 id="modal-title">{mode === 'create' ? 'Add a new bed' : `Edit bed #${initialBed?.recno}`}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close dialog">×</button>
        </div>

        <form onSubmit={handleSubmit} className="bed-form">
          <div className="form-grid">
            <label className="field field-wide">
              <span>Name</span>
              <input ref={firstFieldRef} type="text" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Bed A1" />
            </label>

            <label className="field">
              <span>Size (m²)</span>
              <input type="number" value={form.size} onChange={(e) => update('size', e.target.value)} placeholder="50" />
            </label>

            <label className="field">
              <span>Plant distance</span>
              <input type="number" value={form.plantdistance} onChange={(e) => update('plantdistance', e.target.value)} placeholder="30" />
            </label>

            <label className="field">
              <span>Crop recno</span>
              <input type="number" value={form.croprecno} onChange={(e) => update('croprecno', e.target.value)} placeholder="1" />
            </label>

            <label className="field">
              <span>Variety recno</span>
              <input type="number" value={form.varietyrecno} onChange={(e) => update('varietyrecno', e.target.value)} placeholder="1" />
            </label>

            <label className="field field-wide">
              <span>Plantation date</span>
              <input type="date" value={form.plantationdate} onChange={(e) => update('plantationdate', e.target.value)} />
            </label>

            <div className="field-divider field-wide">Nutrients (NPK) &amp; soil</div>

            <label className="field">
              <span>Nitrogen (N)</span>
              <input type="number" value={form.n} onChange={(e) => update('n', e.target.value)} placeholder="120" />
            </label>

            <label className="field">
              <span>Phosphorus (P)</span>
              <input type="number" value={form.p} onChange={(e) => update('p', e.target.value)} placeholder="60" />
            </label>

            <label className="field">
              <span>Potassium (K)</span>
              <input type="number" value={form.k} onChange={(e) => update('k', e.target.value)} placeholder="40" />
            </label>

            <label className="field">
              <span>Soil pH</span>
              <input type="text" value={form.ph} onChange={(e) => update('ph', e.target.value)} placeholder="6.5" />
            </label>

            <div className="field-divider field-wide">Other details</div>

            <label className="field">
              <span>Seed / sapling</span>
              <input type="text" value={form.seedsapling} onChange={(e) => update('seedsapling', e.target.value)} placeholder="Seed" />
            </label>

            <label className="field">
              <span>Tenant</span>
              <input type="text" value={form.tenant} onChange={(e) => update('tenant', e.target.value)} placeholder="T1" />
            </label>

            <label className="field field-wide">
              <span>Details</span>
              <textarea rows={3} value={form.details} onChange={(e) => update('details', e.target.value)} placeholder="Any notes about this bed…" />
            </label>
          </div>

          {validationError && <p className="form-error">{validationError}</p>}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving…' : mode === 'create' ? 'Create bed' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
