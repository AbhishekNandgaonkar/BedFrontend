import { useEffect } from 'react'

export default function Toast({ message, kind, onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 3200)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className={`toast toast-${kind}`} role="status">
      <span className="toast-icon" aria-hidden="true">{kind === 'error' ? '!' : '✓'}</span>
      <span>{message}</span>
    </div>
  )
}
