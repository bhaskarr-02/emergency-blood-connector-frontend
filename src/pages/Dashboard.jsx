import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { donorService } from '../services/donorService'
import { requestService } from '../services/requestService'
import { RequestCard } from '../components/BloodCard'
import Notification, { useNotification } from '../components/Notification'
import './Dashboard.css'

const STATUS_OPTS = ['OPEN','IN_PROGRESS','FULFILLED','CANCELLED']

export default function Dashboard() {
  const { user, isDonor } = useAuth()
  const { notif, show, clear } = useNotification()
  const [donorProfile, setDonorProfile] = useState(null)
  const [myRequests, setMyRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [availability, setAvailability] = useState(null)

  useEffect(() => {
    const fetches = [requestService.getMy().then(setMyRequests).catch(() => [])]
    if (isDonor()) {
      fetches.push(donorService.getMe().then(d => { setDonorProfile(d); setAvailability(d.availability) }).catch(() => {}))
    }
    Promise.all(fetches).finally(() => setLoading(false))
  }, [])

  const handleAvailability = async (newStatus) => {
    try {
      await donorService.update(donorProfile.id, { availability: newStatus })
      setAvailability(newStatus)
      setDonorProfile(p => ({ ...p, availability: newStatus }))
      show('Availability updated!', 'success')
    } catch {
      show('Failed to update availability.', 'error')
    }
  }

  const handleUpdateReqStatus = async (id, status) => {
    try {
      await requestService.updateStatus(id, status)
      setMyRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r))
      show('Request status updated!', 'success')
    } catch {
      show('Failed to update request.', 'error')
    }
  }

  if (loading) return <div className="spinner" style={{ marginTop: 100 }} />

  const openRequests = myRequests.filter(r => r.status === 'OPEN').length

  return (
    <div className="dashboard page-enter">
      <Notification {...notif} onClose={clear} />

      <div className="page-header">
        <div className="container">
          <h1>Welcome, {user?.fullName?.split(' ')[0]} 👋</h1>
          <p>{user?.email} · <span className="dash-role">{user?.role?.replace('ROLE_', '')}</span></p>
        </div>
      </div>

      <div className="container dash-body">

        {/* ── Stats strip ── */}
        <div className="dash-stats">
          <div className="dash-stat">
            <span className="dash-stat__num">{myRequests.length}</span>
            <span className="dash-stat__label">Total Requests</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat__num">{openRequests}</span>
            <span className="dash-stat__label">Open</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat__num">{myRequests.filter(r => r.status === 'FULFILLED').length}</span>
            <span className="dash-stat__label">Fulfilled</span>
          </div>
          {donorProfile && (
            <div className="dash-stat">
              <span className={`dash-stat__num dash-stat__num--${availability === 'AVAILABLE' ? 'green' : 'red'}`}>
                {availability === 'AVAILABLE' ? '✅' : '⛔'}
              </span>
              <span className="dash-stat__label">Donor Status</span>
            </div>
          )}
        </div>

        <div className="dash-layout">
          {/* ── Left column ── */}
          <div className="dash-main">
            <div className="dash-section-head">
              <h2>My Blood Requests</h2>
              <Link to="/request-blood" className="btn btn-primary">+ New Request</Link>
            </div>

            {myRequests.length === 0 ? (
              <div className="dash-empty">
                <div className="dash-empty__icon">📋</div>
                <h3>No requests yet</h3>
                <p>Post a request when someone needs blood.</p>
                <Link to="/request-blood" className="btn btn-primary" style={{ marginTop: 16 }}>Post Request</Link>
              </div>
            ) : (
              <div className="dash-requests">
                {myRequests.map(r => (
                  <RequestCard key={r.id} request={r} showActions onUpdateStatus={handleUpdateReqStatus} />
                ))}
              </div>
            )}
          </div>

          {/* ── Right column ── */}
          <div className="dash-side">
            {/* Donor profile card */}
            {donorProfile ? (
              <div className="card dash-donor-card">
                <div className="dash-donor-card__header">
                  <div className="dash-donor-card__avatar">{donorProfile.fullName?.[0]}</div>
                  <div>
                    <h3>{donorProfile.fullName}</h3>
                    <p>{donorProfile.city}, {donorProfile.state}</p>
                  </div>
                  <span className="badge badge-blood">{donorProfile.bloodGroup}</span>
                </div>

                <div className="dash-donor-card__avail">
                  <p className="form-label" style={{ marginBottom: 8 }}>Your Availability</p>
                  <div className="avail-toggle">
                    <button
                      className={`avail-btn ${availability === 'AVAILABLE' ? 'avail-btn--active' : ''}`}
                      onClick={() => handleAvailability('AVAILABLE')}>
                      ✅ Available
                    </button>
                    <button
                      className={`avail-btn ${availability === 'UNAVAILABLE' ? 'avail-btn--unavail' : ''}`}
                      onClick={() => handleAvailability('UNAVAILABLE')}>
                      ⛔ Unavailable
                    </button>
                    <button
                      className={`avail-btn ${availability === 'DONATED_RECENTLY' ? 'avail-btn--recent' : ''}`}
                      onClick={() => handleAvailability('DONATED_RECENTLY')}>
                      🕐 Donated Recently
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card dash-register-card">
                <div className="dash-register-card__icon">🩸</div>
                <h3>Become a Donor</h3>
                <p>Register as a blood donor and help save lives in your community.</p>
                <Link to="/register-donor" className="btn btn-primary" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }}>
                  Register as Donor
                </Link>
              </div>
            )}

            <div className="card dash-quick-links">
              <h4>Quick Links</h4>
              <Link to="/search" className="quick-link">🔍 Search Donors</Link>
              <Link to="/requests/open" className="quick-link">📋 View Open Requests</Link>
              <Link to="/request-blood" className="quick-link">🆘 Post Emergency Request</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
