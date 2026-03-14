import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { donorService } from '../services/donorService'
import { requestService } from '../services/requestService'
import Notification, { useNotification } from '../components/Notification'
import './AdminPanel.css'

export default function AdminPanel() {
  const { notif, show, clear } = useNotification()
  const [tab, setTab] = useState('dashboard')
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [donors, setDonors] = useState([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { loadAll() }, [])

  const loadAll = async () => {
    setLoading(true)
    try {
      const [statsRes, usersRes, donorsRes, reqsRes] = await Promise.all([
        api.get('/admin/dashboard').then(r => r.data),
        api.get('/admin/users').then(r => r.data),
        donorService.getAll(),
        requestService.getAll(),
      ])
      setStats(statsRes)
      setUsers(usersRes)
      setDonors(donorsRes)
      setRequests(reqsRes)
    } catch (err) {
      show('Failed to load admin data.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return
    try {
      await api.delete(`/admin/users/${id}`)
      setUsers(u => u.filter(x => x.id !== id))
      show('User deleted.', 'success')
    } catch { show('Delete failed.', 'error') }
  }

  const handleDeleteDonor = async (id) => {
    if (!window.confirm('Remove this donor?')) return
    try {
      await donorService.delete(id)
      setDonors(d => d.filter(x => x.id !== id))
      show('Donor removed.', 'success')
    } catch { show('Delete failed.', 'error') }
  }

  const handleDeleteRequest = async (id) => {
    if (!window.confirm('Delete this request?')) return
    try {
      await requestService.delete(id)
      setRequests(r => r.filter(x => x.id !== id))
      show('Request deleted.', 'success')
    } catch { show('Delete failed.', 'error') }
  }

  const TABS = [
    { key: 'dashboard', label: '📊 Dashboard' },
    { key: 'users', label: `👥 Users (${users.length})` },
    { key: 'donors', label: `🩸 Donors (${donors.length})` },
    { key: 'requests', label: `📋 Requests (${requests.length})` },
  ]

  if (loading) return <div className="spinner" style={{ marginTop: 100 }} />

  return (
    <div className="admin page-enter">
      <Notification {...notif} onClose={clear} />

      <div className="page-header">
        <div className="container">
          <h1>⚙️ Admin Panel</h1>
          <p>Manage users, donors, and blood requests.</p>
        </div>
      </div>

      <div className="container admin-body">
        <div className="admin-tabs">
          {TABS.map(t => (
            <button key={t.key}
              className={`admin-tab ${tab === t.key ? 'admin-tab--active' : ''}`}
              onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {tab === 'dashboard' && stats && (
          <div className="admin-section">
            <div className="admin-stats">
              {[
                { label: 'Total Users', val: stats.totalUsers, icon: '👥' },
                { label: 'Total Donors', val: stats.totalDonors, icon: '🩸' },
                { label: 'Available Donors', val: stats.availableDonors, icon: '✅' },
                { label: 'Open Requests', val: stats.openRequests, icon: '📋' },
                { label: 'Fulfilled', val: stats.fulfilledRequests, icon: '🎉' },
                { label: 'Critical Now', val: stats.criticalRequests, icon: '🚨' },
              ].map(s => (
                <div key={s.label} className="admin-stat-card">
                  <span className="admin-stat-card__icon">{s.icon}</span>
                  <span className="admin-stat-card__num">{s.val}</span>
                  <span className="admin-stat-card__label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users */}
        {tab === 'users' && (
          <div className="admin-section">
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Joined</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>#{u.id}</td>
                      <td><strong>{u.fullName}</strong></td>
                      <td>{u.email}</td>
                      <td>{u.phone}</td>
                      <td><span className={`badge ${u.role === 'ROLE_ADMIN' ? 'badge-critical' : u.role === 'ROLE_DONOR' ? 'badge-blood' : 'badge-open'}`}>
                        {u.role?.replace('ROLE_', '')}
                      </span></td>
                      <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                      <td>
                        <button className="admin-del-btn" onClick={() => handleDeleteUser(u.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Donors */}
        {tab === 'donors' && (
          <div className="admin-section">
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th><th>Name</th><th>Blood Group</th><th>City</th><th>Phone</th><th>Availability</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {donors.map(d => (
                    <tr key={d.id}>
                      <td>#{d.id}</td>
                      <td><strong>{d.fullName}</strong></td>
                      <td><span className="badge badge-blood">{d.bloodGroup}</span></td>
                      <td>{d.city}, {d.state}</td>
                      <td>{d.phone}</td>
                      <td><span className={`badge ${d.availability === 'AVAILABLE' ? 'badge-open' : 'badge-cancelled'}`}>
                        {d.availability}
                      </span></td>
                      <td>
                        <button className="admin-del-btn" onClick={() => handleDeleteDonor(d.id)}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Requests */}
        {tab === 'requests' && (
          <div className="admin-section">
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th><th>Patient</th><th>Blood</th><th>Hospital</th><th>Urgency</th><th>Status</th><th>Date</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(r => (
                    <tr key={r.id}>
                      <td>#{r.id}</td>
                      <td><strong>{r.patientName}</strong></td>
                      <td><span className="badge badge-blood">{r.bloodGroup}</span></td>
                      <td>{r.hospital}, {r.city}</td>
                      <td><span className={`badge badge-${r.urgency?.toLowerCase()}`}>{r.urgency}</span></td>
                      <td><span className={`badge ${r.status === 'OPEN' ? 'badge-open' : r.status === 'FULFILLED' ? 'badge-fulfilled' : 'badge-cancelled'}`}>{r.status}</span></td>
                      <td>{r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                      <td>
                        <button className="admin-del-btn" onClick={() => handleDeleteRequest(r.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
