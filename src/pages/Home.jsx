import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { requestService } from '../services/requestService'
import { donorService } from '../services/donorService'
import { RequestCard } from '../components/BloodCard'
import './Home.css'

const BLOOD_GROUPS = ['A+','A-','B+','B-','AB+','AB-','O+','O-']

export default function Home() {
  const [urgentRequests, setUrgentRequests] = useState([])
  const [stats, setStats] = useState({ donors: 0, requests: 0, cities: 0 })

  useEffect(() => {
    requestService.search({ urgency: 'CRITICAL' })
      .then(data => setUrgentRequests(data.slice(0, 3)))
      .catch(() => {})

    Promise.all([
      donorService.search({}),
      requestService.getOpen(),
    ]).then(([donors, reqs]) => {
      const cities = new Set(donors.map(d => d.city)).size
      setStats({ donors: donors.length, requests: reqs.length, cities })
    }).catch(() => {})
  }, [])

  return (
    <div className="home page-enter">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg-text" aria-hidden>BLOOD</div>
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__pill">🚨 Emergency Network Active</div>
            <h1 className="hero__title">
              Be the reason<br />
              someone <em>lives today</em>
            </h1>
            <p className="hero__sub">
              Connect with verified blood donors near you in minutes.
              Every drop counts. Every second matters.
            </p>
            <div className="hero__actions">
              <Link to="/request-blood" className="btn btn-primary btn-lg">
                🆘 Request Blood Now
              </Link>
              <Link to="/register-donor" className="btn btn-outline btn-lg">
                💉 Become a Donor
              </Link>
            </div>

            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-num">{stats.donors}+</span>
                <span className="hero__stat-label">Registered Donors</span>
              </div>
              <div className="hero__stat-sep" />
              <div className="hero__stat">
                <span className="hero__stat-num">{stats.requests}+</span>
                <span className="hero__stat-label">Open Requests</span>
              </div>
              <div className="hero__stat-sep" />
              <div className="hero__stat">
                <span className="hero__stat-num">{stats.cities}+</span>
                <span className="hero__stat-label">Cities Covered</span>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__circle hero__circle--1" />
            <div className="hero__circle hero__circle--2" />
            <div className="hero__drop-wrap">
              <div className="hero__big-drop">🩸</div>
              <div className="hero__groups">
                {BLOOD_GROUPS.map((g, i) => (
                  <div key={g} className="hero__group-chip" style={{ '--i': i }}>{g}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section how">
        <div className="container">
          <div className="section-head">
            <h2>How It Works</h2>
            <p>Three steps between a request and a life saved.</p>
          </div>
          <div className="how__steps">
            {[
              { icon: '📋', step: '01', title: 'Post a Request', desc: 'Enter patient details, blood group, hospital and urgency level.' },
              { icon: '🔍', step: '02', title: 'We Find Donors', desc: 'Our network instantly surfaces available donors matching your blood group nearby.' },
              { icon: '🤝', step: '03', title: 'Connect & Donate', desc: 'Contact the donor directly. A life is saved. A hero is made.' },
            ].map(s => (
              <div key={s.step} className="how__step">
                <div className="how__step-num">{s.step}</div>
                <div className="how__step-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Urgent Requests ── */}
      {urgentRequests.length > 0 && (
        <section className="section urgent">
          <div className="container">
            <div className="section-head section-head--split">
              <div>
                <div className="urgent__badge">🚨 Critical</div>
                <h2>Urgent Requests</h2>
                <p>These patients need blood immediately.</p>
              </div>
              <Link to="/requests/open" className="btn btn-outline">View All Requests →</Link>
            </div>
            <div className="cards-grid">
              {urgentRequests.map(r => <RequestCard key={r.id} request={r} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── Blood Groups ── */}
      <section className="section groups">
        <div className="container">
          <div className="section-head">
            <h2>Find Donors by Blood Group</h2>
            <p>Select your required blood type to see available donors.</p>
          </div>
          <div className="groups__grid">
            {BLOOD_GROUPS.map(g => {
              const key = g.replace('+','_POSITIVE').replace('-','_NEGATIVE')
              return (
                <Link key={g} to={`/search?bloodGroup=${key}`} className="groups__chip">
                  <span className="groups__chip-type">{g}</span>
                  <span className="groups__chip-label">Find Donors</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Ready to save a life?</h2>
            <p>Register as a donor today. It takes 5 minutes and costs nothing.</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/register-donor" className="btn btn-primary btn-lg">Register as Donor</Link>
            <Link to="/search" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}>Search Donors</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
