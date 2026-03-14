import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__drop">🩸</span>
          <span className="footer__name">Blood<em>Connect</em></span>
          <p className="footer__tagline">Every donation is a second chance at life.</p>
        </div>
        <div className="footer__cols">
          <div className="footer__col">
            <h4>Donors</h4>
            <Link to="/search">Find a Donor</Link>
            <Link to="/register-donor">Become a Donor</Link>
          </div>
          <div className="footer__col">
            <h4>Requests</h4>
            <Link to="/requests/open">Open Requests</Link>
            <Link to="/request-blood">Post a Request</Link>
          </div>
          <div className="footer__col">
            <h4>Account</h4>
            <Link to="/login">Sign In</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </div>
      </div>
      <div className="footer__bottom container">
        <p>© {new Date().getFullYear()} BloodConnect. Built with care for humanity.</p>
        <p>In an emergency call <strong>108</strong></p>
      </div>
    </footer>
  )
}
