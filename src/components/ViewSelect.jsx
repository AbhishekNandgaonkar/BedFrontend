import { useEffect, useRef, useState } from 'react'

const VIEW_OPTIONS = [
  {
    id: 'card',
    label: 'Card view',
    hint: 'Grid of detail cards',
    icon: (
      <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
        <rect x="1" y="1" width="6" height="6" rx="1.2" fill="currentColor" />
        <rect x="9" y="1" width="6" height="6" rx="1.2" fill="currentColor" />
        <rect x="1" y="9" width="6" height="6" rx="1.2" fill="currentColor" />
        <rect x="9" y="9" width="6" height="6" rx="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'single',
    label: 'Single column',
    hint: 'One wide card per row',
    icon: (
      <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
        <rect x="1" y="1" width="14" height="4.2" rx="1.1" fill="currentColor" />
        <rect x="1" y="6.4" width="14" height="4.2" rx="1.1" fill="currentColor" />
        <rect x="1" y="11.8" width="14" height="3.2" rx="1.1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'list',
    label: 'List view',
    hint: 'Compact table rows',
    icon: (
      <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
        <rect x="1" y="1.5" width="3.2" height="3.2" rx="0.8" fill="currentColor" />
        <rect x="5.6" y="2.1" width="9.4" height="2" rx="1" fill="currentColor" />
        <rect x="1" y="6.4" width="3.2" height="3.2" rx="0.8" fill="currentColor" />
        <rect x="5.6" y="7" width="9.4" height="2" rx="1" fill="currentColor" />
        <rect x="1" y="11.3" width="3.2" height="3.2" rx="0.8" fill="currentColor" />
        <rect x="5.6" y="11.9" width="9.4" height="2" rx="1" fill="currentColor" />
      </svg>
    ),
  },
]

export default function ViewSelect({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const current = VIEW_OPTIONS.find((opt) => opt.id === value) || VIEW_OPTIONS[0]

  useEffect(() => {
    function handleClickOutside(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div className="view-select" ref={rootRef}>
      <button
        type="button"
        className="btn btn-ghost view-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="view-select-icon">{current.icon}</span>
        Select
        <svg className="view-select-caret" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul className="view-select-menu" role="listbox">
          {VIEW_OPTIONS.map((opt) => (
            <li key={opt.id}>
              <button
                type="button"
                role="option"
                aria-selected={value === opt.id}
                className={`view-select-option ${value === opt.id ? 'is-active' : ''}`}
                onClick={() => {
                  onChange(opt.id)
                  setOpen(false)
                }}
              >
                <span className="view-select-icon">{opt.icon}</span>
                <span className="view-select-text">
                  <span className="view-select-label">{opt.label}</span>
                  <span className="view-select-hint">{opt.hint}</span>
                </span>
                {value === opt.id && (
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="view-select-check">
                    <path d="M3 8.5L6.2 11.5L13 4.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
