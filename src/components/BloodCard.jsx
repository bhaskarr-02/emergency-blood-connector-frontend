import React from 'react'
import './BloodCard.css'

const URGENCY_CLASS = {
  CRITICAL: 'badge-critical',
  HIGH: 'badge-high',
  MEDIUM: 'badge-medium',
  LOW: 'badge-low',
}

const STATUS_CLASS = {
  OPEN: 'badge-open',
  FULFILLED: 'badge-fulfilled',
  CANCELLED: 'badge-cancelled',
  IN_PROGRESS: 'badge-high',
  EXPIRED: 'badge-cancelled',
}

export function DonorCard({ donor, onContact }) {
  return (
    <div className="blood-card blood-card--donor">
      <div className="blood-card__header">
        <div className="blood-card__avatar">{donor.fullName?.[0]}</div>
        <div>
          <h3 className="blood-card__name">{donor.fullName}</h3>
          <p className="blood-card__location">📍 {donor.city}, {donor.state}</p>
        </div>
        <span className="badge badge-blood blood-card__group">{donor.bloodGroup}</span>
      </div>

      <div className="blood-card__meta">
        <div className="blood-card__stat">
          <span className="blood-card__stat-label">Age</span>
          <span className="blood-card__stat-val">{donor.age ?? '—'}</span>
        </div>
        <div className="blood-card__stat">
          <span className="blood-card__stat-label">Last Donated</span>
          <span className="blood-card__stat-val">
            {donor.lastDonationDate ? new Date(donor.lastDonationDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'First time'}
          </span>
        </div>
        <div className="blood-card__stat">
          <span className="blood-card__stat-label">Status</span>
          <span className={`badge ${donor.availability === 'AVAILABLE' ? 'badge-open' : 'badge-cancelled'}`}>
            {donor.availability === 'AVAILABLE' ? 'Available' : 'Unavailable'}
          </span>
        </div>
      </div>

      {onContact && (
        <button className="btn btn-primary btn-block" onClick={() => onContact(donor)}>
          Contact Donor
        </button>
      )}
    </div>
  )
}

export function RequestCard({ request, onUpdateStatus, showActions }) {
  return (
    <div className={`blood-card blood-card--request blood-card--${request.urgency?.toLowerCase()}`}>
      <div className="blood-card__urgency-bar" />
      <div className="blood-card__header">
        <div>
          <h3 className="blood-card__name">{request.patientName}</h3>
          <p className="blood-card__location">🏥 {request.hospital}, {request.city}</p>
        </div>
        <div className="blood-card__badges">
          <span className="badge badge-blood">{request.bloodGroup}</span>
          <span className={`badge ${URGENCY_CLASS[request.urgency]}`}>{request.urgency}</span>
        </div>
      </div>

      <div className="blood-card__meta">
        <div className="blood-card__stat">
          <span className="blood-card__stat-label">Units Needed</span>
          <span className="blood-card__stat-val">{request.unitsRequired}</span>
        </div>
        <div className="blood-card__stat">
          <span className="blood-card__stat-label">Status</span>
          <span className={`badge ${STATUS_CLASS[request.status]}`}>{request.status}</span>
        </div>
        <div className="blood-card__stat">
          <span className="blood-card__stat-label">Posted</span>
          <span className="blood-card__stat-val">
            {request.createdAt ? new Date(request.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'}
          </span>
        </div>
      </div>

      {request.additionalInfo && (
        <p className="blood-card__note">{request.additionalInfo}</p>
      )}

      <div className="blood-card__footer">
        <a href={`tel:${request.contactPhone}`} className="btn btn-outline">
          📞 {request.contactPhone}
        </a>
        {showActions && onUpdateStatus && request.status === 'OPEN' && (
          <button className="btn btn-primary" onClick={() => onUpdateStatus(request.id, 'FULFILLED')}>
            Mark Fulfilled
          </button>
        )}
      </div>
    </div>
  )
}
