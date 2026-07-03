import { useState, useEffect, useRef } from 'react'

// Hardcoded demo credentials — frontend-only gate.
// Swap this out for a real API call once backend auth exists.
const VALID_USERNAME = 'admin'
const VALID_PASSWORD = 'bedmast123'

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const userRef = useRef(null)

  useEffect(() => {
    userRef.current?.focus()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return
    setError('')

    if (!username.trim() || !password) {
      triggerError('Please enter both username and password.')
      return
    }

    setSubmitting(true)
    // Small delay so the button's loading state actually reads as "checking"
    setTimeout(() => {
      if (username.trim() === VALID_USERNAME && password === VALID_PASSWORD) {
        sessionStorage.setItem('bedmast_auth', 'true')
        sessionStorage.setItem('bedmast_user', username.trim())
        onLogin(username.trim())
      } else {
        setSubmitting(false)
        triggerError('Incorrect username or password.')
      }
    }, 500)
  }

  function triggerError(message) {
    setError(message)
    setShake(true)
    setTimeout(() => setShake(false), 420)
  }

  return (
    <div className="login-page">
      <div className="login-backdrop" aria-hidden="true">
        <div className="login-blob login-blob-1" />
        <div className="login-blob login-blob-2" />
      </div>

      <div className={`login-card ${shake ? 'login-card-shake' : ''}`}>
        <div className="login-brand">
          <span className="brand-mark" aria-hidden="true">⛁</span>
          <div>
            <h1>Bedmast</h1>
            <p className="brand-sub">Field &amp; bed record keeper</p>
          </div>
        </div>

        <p className="login-tagline">Sign in to manage your bed records.</p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label className="login-field">
            <span className="login-label">Username</span>
            <input
              ref={userRef}
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
            />
          </label>

          <label className="login-field">
            <span className="login-label">Password</span>
            <div className="login-password-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈' : '👁'}
              </button>
            </div>
          </label>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary login-submit" disabled={submitting}>
            {submitting ? <span className="login-spinner" aria-hidden="true" /> : null}
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="login-hint">Demo credentials: <code>admin</code> / <code>bedmast123</code></p>
      </div>
    </div>
  )
}
