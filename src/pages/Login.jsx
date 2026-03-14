import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { authService } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import Notification, { useNotification } from '../components/Notification'
import './Auth.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { notif, show, clear } = useNotification()

  const from = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
    const data = await authService.login(form)
    login(data)
    navigate(from, { replace: true })
  } catch (err) {

    let message = 'Invalid credentials. Please try again.'

    if (err.response && err.response.data) {
      if (typeof err.response.data === 'string') {
        message = err.response.data
      } else if (err.response.data.message) {
        message = err.response.data.message
      }
    }

    show(message, 'error')
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="auth-page page-enter">
      <Notification {...notif} onClose={clear} />
      <div className="auth-deco" />

      <div className="auth-card">
        <div className="auth-card__brand">
          <span className="auth-card__drop">🩸</span>
          <span className="auth-card__brand-name">Blood<em>Connect</em></span>
        </div>

        <div className="auth-card__head">
          <h2>Welcome back</h2>
          <p>Sign in to manage your donor profile and requests.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg auth-btn" disabled={loading}>
            {loading ? <span className="btn-spinner" /> : null}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="auth-card__switch">
          Don't have an account?{' '}
          <Link to="/register-donor">Register as Donor</Link>
        </p>
      </div>
    </div>
  )
}
