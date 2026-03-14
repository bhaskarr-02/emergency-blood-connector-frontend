import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requestService } from '../services/requestService'
import { useAuth } from '../context/AuthContext'
import Notification, { useNotification } from '../components/Notification'
import './RequestBlood.css'

const BLOOD_GROUPS = [
  { label: 'A+', value: 'A_POSITIVE' }, { label: 'A-', value: 'A_NEGATIVE' },
  { label: 'B+', value: 'B_POSITIVE' }, { label: 'B-', value: 'B_NEGATIVE' },
  { label: 'AB+', value: 'AB_POSITIVE' }, { label: 'AB-', value: 'AB_NEGATIVE' },
  { label: 'O+', value: 'O_POSITIVE' }, { label: 'O-', value: 'O_NEGATIVE' },
]

export default function RequestBlood() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const { notif, show, clear } = useNotification()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    patientName: '', bloodGroup: '', unitsRequired: 1,
    urgency: 'HIGH', hospital: '', city: '', state: '',
    contactPhone: '', additionalInfo: ''
  })

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isAuthenticated()) {
      navigate('/login', { state: { from: { pathname: '/request-blood' } } })
      return
    }
    setLoading(true)
    try {
      await requestService.create({ ...form, unitsRequired: parseInt(form.unitsRequired) })
      show('Blood request posted successfully! Donors will be notified.', 'success')
      setTimeout(() => navigate('/dashboard'), 1500)
    } catch (err) {
      show(err.response?.data?.message || 'Failed to post request. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="request-page page-enter">
      <Notification {...notif} onClose={clear} />

      <div className="page-header">
        <div className="container">
          <h1>🆘 Request Blood</h1>
          <p>Fill in the details and we'll alert matching donors in your area immediately.</p>
        </div>
      </div>

      <div className="container request-body">
        <div className="request-layout">
          <form onSubmit={handleSubmit} className="request-form card">
            <h3 className="request-form__section">Patient Information</h3>
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Patient Name *</label>
                <input className="form-input" placeholder="Full name of patient"
                  value={form.patientName} onChange={set('patientName')} required />
              </div>
              <div className="form-group">
                <label className="form-label">Blood Group Required *</label>
                <select className="form-select" value={form.bloodGroup} onChange={set('bloodGroup')} required>
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Units Required *</label>
                <input type="number" className="form-input" min={1} max={10}
                  value={form.unitsRequired} onChange={set('unitsRequired')} required />
              </div>
              <div className="form-group">
                <label className="form-label">Urgency Level *</label>
                <select className="form-select" value={form.urgency} onChange={set('urgency')} required>
                  <option value="CRITICAL">🚨 Critical — Need within hours</option>
                  <option value="HIGH">⚠️ High — Need within a day</option>
                  <option value="MEDIUM">🟡 Medium — Need within 2–3 days</option>
                  <option value="LOW">🟢 Low — Need within a week</option>
                </select>
              </div>
            </div>

            <h3 className="request-form__section">Hospital & Location</h3>
            <div className="form-row-2">
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label className="form-label">Hospital Name *</label>
                <input className="form-input" placeholder="e.g. Apollo Hospital"
                  value={form.hospital} onChange={set('hospital')} required />
              </div>
              <div className="form-group">
                <label className="form-label">City *</label>
                <input className="form-input" placeholder="City"
                  value={form.city} onChange={set('city')} required />
              </div>
              <div className="form-group">
                <label className="form-label">State *</label>
                <input className="form-input" placeholder="State"
                  value={form.state} onChange={set('state')} required />
              </div>
            </div>

            <h3 className="request-form__section">Contact</h3>
            <div className="form-row-2">
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label className="form-label">Contact Phone *</label>
                <input className="form-input" placeholder="Mobile number for donors to call"
                  value={form.contactPhone} onChange={set('contactPhone')} required />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label className="form-label">Additional Notes</label>
                <textarea className="form-textarea" placeholder="Any additional information about the patient's condition…"
                  value={form.additionalInfo} onChange={set('additionalInfo')} rows={3} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}
              style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? <span className="btn-spinner" /> : '🆘'}
              {loading ? 'Posting Request…' : 'Post Emergency Request'}
            </button>

            {!isAuthenticated() && (
              <p className="request-form__login-note">
                You'll be redirected to login before your request is posted.
              </p>
            )}
          </form>

          <div className="request-tips">
            <div className="tip-card">
              <div className="tip-card__icon">⚡</div>
              <h4>Act Fast</h4>
              <p>Choose CRITICAL urgency only for immediate surgery or life-threatening situations.</p>
            </div>
            <div className="tip-card">
              <div className="tip-card__icon">📞</div>
              <h4>Stay Reachable</h4>
              <p>Provide a phone number that will be answered promptly by someone at the hospital.</p>
            </div>
            <div className="tip-card">
              <div className="tip-card__icon">✅</div>
              <h4>Update When Fulfilled</h4>
              <p>Once blood is arranged, mark your request as fulfilled so donors aren't kept waiting.</p>
            </div>
            <div className="tip-card tip-card--emergency">
              <div className="tip-card__icon">🚑</div>
              <h4>Emergency Hotline</h4>
              <p>Call <strong>108</strong> for ambulance services in India.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
