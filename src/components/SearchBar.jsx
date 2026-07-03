export default function SearchBar({ value, onChange, resultCount, totalCount }) {
  return (
    <div className="search-bar">
      <svg className="search-bar-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
        <circle cx="7" cy="7" r="5.2" stroke="currentColor" strokeWidth="1.6" fill="none" />
        <path d="M11 11L15 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        className="search-bar-input"
        placeholder="Search beds by name…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search beds by name"
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
      {value && (
        <span className="search-bar-count">
          {resultCount} of {totalCount}
        </span>
      )}
    </div>
  )
}
