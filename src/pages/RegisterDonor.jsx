import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { donorService } from '../services/donorService'
import { useAuth } from '../context/AuthContext'
import Notification, { useNotification } from '../components/Notification'
import './Auth.css'
import './RegSteps.css'

const BLOOD_GROUPS = [
  { label: 'A+', value: 'A_POSITIVE' }, { label: 'A-', value: 'A_NEGATIVE' },
  { label: 'B+', value: 'B_POSITIVE' }, { label: 'B-', value: 'B_NEGATIVE' },
  { label: 'AB+', value: 'AB_POSITIVE' }, { label: 'AB-', value: 'AB_NEGATIVE' },
  { label: 'O+', value: 'O_POSITIVE' }, { label: 'O-', value: 'O_NEGATIVE' },
]

export default function RegisterDonor() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { notif, show, clear } = useNotification()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  const [account, setAccount] = useState({ fullName: '', email: '', password: '', phone: '' })
  const [donor, setDonor] = useState({
    fullName: '', phone: '', bloodGroup: '', city: '', state: '', address: '', age: '', lastDonationDate: ''
  })

  const handleAccountChange = e => {
    const { name, value } = e.target
    setAccount(p => ({ ...p, [name]: value }))
    if (name === 'fullName') setDonor(p => ({ ...p, fullName: value }))
    if (name === 'phone') setDonor(p => ({ ...p, phone: value }))
  }

  const handleDonorChange = e => setDonor(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleStep1 = (e) => {
    e.preventDefault()
    if (!account.fullName || !account.email || !account.password || !account.phone) {
      show('Please fill all account fields.', 'error'); return
    }
    setStep(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!donor.bloodGroup || !donor.city || !donor.state || !donor.age) {
      show('Please fill all required donor fields.', 'error'); return
    }
    setLoading(true)
    try {
      const authResp = await authService.register({ ...account, role: 'ROLE_USER' })
      login(authResp)

      await donorService.register({
        ...donor,
        age: parseInt(donor.age),
        lastDonationDate: donor.lastDonationDate || null,
      })
      show('You are now registered as a donor! 🎉', 'success')
      setTimeout(() => navigate('/dashboard'), 1200)
    } catch (err) {
      show(err.response?.data?.message || 'Registration failed. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page page-enter">
      <Notification {...notif} onClose={clear} />
      <div className="auth-deco" />

      <div className="auth-card auth-card--wide">
        <div className="auth-card__brand">
          <span className="auth-card__drop">🩸</span>
          <span className="auth-card__brand-name">Blood<em>Connect</em></span>
        </div>

        <div className="auth-card__head">
          <h2>Become a Donor</h2>
          <p>Step {step} of 2 — {step === 1 ? 'Create your account' : 'Donor details'}</p>
        </div>

        <div className="reg-steps">
          <div className={`reg-step ${step >= 1 ? 'reg-step--active' : ''}`}>1</div>
          <div className="reg-step-line" />
          <div className={`reg-step ${step >= 2 ? 'reg-step--active' : ''}`}>2</div>
        </div>

        {step === 1 ? (
          <form onSubmit={handleStep1} className="auth-form">
            <div className="auth-form-grid">
              <div className="form-group form-group--full">
                <label className="form-label">Full Name</label>
                <input name="fullName" className="form-input" placeholder="Your full name"
                  value={account.fullName} onChange={handleAccountChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input name="email" type="email" className="form-input" placeholder="you@example.com"
                  value={account.email} onChange={handleAccountChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input name="phone" className="form-input" placeholder="+91 9876543210"
                  value={account.phone} onChange={handleAccountChange} required />
              </div>
              <div className="form-group form-group--full">
                <label className="form-label">Password</label>
                <input name="password" type="password" className="form-input" placeholder="At least 6 characters"
                  value={account.password} onChange={handleAccountChange} required minLength={6} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-lg auth-btn">Continue →</button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input name="fullName" className="form-input" value={donor.fullName}
                  onChange={handleDonorChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input name="phone" className="form-input" value={donor.phone}
                  onChange={handleDonorChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Blood Group *</label>
                <select name="bloodGroup" className="form-select" value={donor.bloodGroup}
                  onChange={handleDonorChange} required>
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Age *</label>
                <input name="age" type="number" className="form-input" placeholder="18–65"
                  min={18} max={65} value={donor.age} onChange={handleDonorChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">City *</label>
                <input name="city" className="form-input" placeholder="City"
                  value={donor.city} onChange={handleDonorChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">State *</label>
                <input name="state" className="form-input" placeholder="State"
                  value={donor.state} onChange={handleDonorChange} required />
              </div>
              <div className="form-group form-group--full">
                <label className="form-label">Address (optional)</label>
                <input name="address" className="form-input" placeholder="Street address"
                  value={donor.address} onChange={handleDonorChange} />
              </div>
              <div className="form-group form-group--full">
                <label className="form-label">Last Donation Date (optional)</label>
                <input name="lastDonationDate" type="date" className="form-input"
                  value={donor.lastDonationDate} onChange={handleDonorChange}
                  max={new Date().toISOString().split('T')[0]} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button type="button" className="btn btn-ghost btn-lg" onClick={() => setStep(1)}>← Back</button>
              <button type="submit" className="btn btn-primary btn-lg auth-btn" disabled={loading} style={{ flex: 1 }}>
                {loading ? <span className="btn-spinner" /> : null}
                {loading ? 'Registering…' : 'Register as Donor 🩸'}
              </button>
            </div>
          </form>
        )}

        <p className="auth-card__switch">
          Already a donor? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
