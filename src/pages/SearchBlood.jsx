import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { donorService } from '../services/donorService'
import { DonorCard } from '../components/BloodCard'
import './Search.css'

const BLOOD_GROUPS = [
  { label: 'A+', value: 'A_POSITIVE' }, { label: 'A-', value: 'A_NEGATIVE' },
  { label: 'B+', value: 'B_POSITIVE' }, { label: 'B-', value: 'B_NEGATIVE' },
  { label: 'AB+', value: 'AB_POSITIVE' }, { label: 'AB-', value: 'AB_NEGATIVE' },
  { label: 'O+', value: 'O_POSITIVE' }, { label: 'O-', value: 'O_NEGATIVE' },
]

export default function SearchBlood() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    bloodGroup: searchParams.get('bloodGroup') || '',
    city: '',
    state: '',
  })
  const [donors, setDonors] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [contactDonor, setContactDonor] = useState(null)

  useEffect(() => {
    if (searchParams.get('bloodGroup')) handleSearch()
  }, [])

  const handleSearch = async (e) => {
    e?.preventDefault()
    setLoading(true)
    setSearched(true)
    try {
      const params = {}
      if (filters.bloodGroup) params.bloodGroup = filters.bloodGroup
      if (filters.city) params.city = filters.city
      if (filters.state) params.state = filters.state
      const data = await donorService.search(params)
      setDonors(data)
    } catch {
      setDonors([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="search-page page-enter">
      <div className="page-header">
        <div className="container">
          <h1>Find Blood Donors</h1>
          <p>Search our network of verified donors near you.</p>
        </div>
      </div>

      <div className="container search-body">
        <form onSubmit={handleSearch} className="search-filters card">
          <div className="search-filters__row">
            <div className="form-group">
              <label className="form-label">Blood Group</label>
              <select className="form-select"
                value={filters.bloodGroup}
                onChange={e => setFilters(p => ({ ...p, bloodGroup: e.target.value }))}>
                <option value="">Any Blood Group</option>
                {BLOOD_GROUPS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-input" placeholder="e.g. Hyderabad"
                value={filters.city}
                onChange={e => setFilters(p => ({ ...p, city: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">State</label>
              <input className="form-input" placeholder="e.g. Telangana"
                value={filters.state}
                onChange={e => setFilters(p => ({ ...p, state: e.target.value }))} />
            </div>
            <button type="submit" className="btn btn-primary search-filters__btn" disabled={loading}>
              {loading ? '⏳' : '🔍'} Search
            </button>
          </div>
        </form>

        {loading && <div className="spinner" />}

        {!loading && searched && (
          <div className="search-results">
            <p className="search-results__count">
              {donors.length === 0 ? 'No donors found.' : `${donors.length} donor${donors.length > 1 ? 's' : ''} found`}
            </p>
            <div className="cards-grid">
              {donors.map(d => (
                <DonorCard key={d.id} donor={d} onContact={setContactDonor} />
              ))}
            </div>
          </div>
        )}

        {!searched && (
          <div className="search-empty">
            <div className="search-empty__icon">🔍</div>
            <h3>Search for donors</h3>
            <p>Use the filters above to find available blood donors in your area.</p>
          </div>
        )}
      </div>

      {/* Contact Modal */}
      {contactDonor && (
        <div className="modal-overlay" onClick={() => setContactDonor(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setContactDonor(null)}>✕</button>
            <h3>Contact Donor</h3>
            <p className="modal__name">{contactDonor.fullName}</p>
            <p className="modal__group badge badge-blood">{contactDonor.bloodGroup}</p>
            <p className="modal__location">📍 {contactDonor.city}, {contactDonor.state}</p>
            <div className="modal__actions">
              <a href={`tel:${contactDonor.phone}`} className="btn btn-primary btn-lg">
                📞 Call {contactDonor.phone}
              </a>
            </div>
            <p className="modal__note">Please call during reasonable hours and be respectful of the donor's time.</p>
          </div>
        </div>
      )}
    </div>
  )
}
