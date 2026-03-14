import React, { useEffect, useState } from 'react'
import { requestService } from '../services/requestService'
import { RequestCard } from '../components/BloodCard'
import './Search.css'

const BLOOD_GROUPS = [
  { label: 'Any', value: '' }, { label: 'A+', value: 'A_POSITIVE' }, { label: 'A-', value: 'A_NEGATIVE' },
  { label: 'B+', value: 'B_POSITIVE' }, { label: 'B-', value: 'B_NEGATIVE' },
  { label: 'AB+', value: 'AB_POSITIVE' }, { label: 'AB-', value: 'AB_NEGATIVE' },
  { label: 'O+', value: 'O_POSITIVE' }, { label: 'O-', value: 'O_NEGATIVE' },
]
const URGENCIES = [
  { label: 'All Urgencies', value: '' }, { label: '🚨 Critical', value: 'CRITICAL' },
  { label: '⚠️ High', value: 'HIGH' }, { label: '🟡 Medium', value: 'MEDIUM' }, { label: '🟢 Low', value: 'LOW' },
]

export default function OpenRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ bloodGroup: '', city: '', urgency: '' })

  const load = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.bloodGroup) params.bloodGroup = filters.bloodGroup
      if (filters.city) params.city = filters.city
      if (filters.urgency) params.urgency = filters.urgency
      const data = await requestService.search(params)
      setRequests(data)
    } catch { setRequests([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  return (
    <div className="search-page page-enter">
      <div className="page-header">
        <div className="container">
          <h1>Open Blood Requests</h1>
          <p>People in need. You could be the reason they survive.</p>
        </div>
      </div>

      <div className="container search-body">
        <div className="search-filters card">
          <div className="search-filters__row">
            <div className="form-group">
              <label className="form-label">Blood Group</label>
              <select className="form-select" value={filters.bloodGroup}
                onChange={e => setFilters(p => ({ ...p, bloodGroup: e.target.value }))}>
                {BLOOD_GROUPS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-input" placeholder="Filter by city"
                value={filters.city}
                onChange={e => setFilters(p => ({ ...p, city: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Urgency</label>
              <select className="form-select" value={filters.urgency}
                onChange={e => setFilters(p => ({ ...p, urgency: e.target.value }))}>
                {URGENCIES.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
              </select>
            </div>
            <button className="btn btn-primary search-filters__btn" onClick={load} disabled={loading}>
              🔍 Filter
            </button>
          </div>
        </div>

        {loading && <div className="spinner" />}

        {!loading && (
          <>
            <p className="search-results__count">
              {requests.length === 0 ? 'No open requests found.' : `${requests.length} open request${requests.length !== 1 ? 's' : ''}`}
            </p>
            <div className="cards-grid">
              {requests.map(r => <RequestCard key={r.id} request={r} />)}
            </div>
            {requests.length === 0 && (
              <div className="search-empty">
                <div className="search-empty__icon">🎉</div>
                <h3>No requests match your filters</h3>
                <p>Try adjusting your filters or check back later.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
