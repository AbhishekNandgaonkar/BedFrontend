export default function EmptyState({ onCreate }) {
  return (
    <div className="empty-state">
      <span className="empty-state-mark" aria-hidden="true">⛁</span>
      <h2>No beds recorded yet</h2>
      <p>Add your first bed to start tracking crops, nutrients, and soil pH.</p>
      <button className="btn btn-primary" onClick={onCreate}>+ New bed</button>
    </div>
  )
}
