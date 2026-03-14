import React, { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout, isAuthenticated, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand">
          <span className="navbar__drop">🩸</span>
          <span className="navbar__name">Blood<em>Connect</em></span>
        </Link>

        <button className="navbar__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>

        <div className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <NavLink to="/search" className="navbar__link" onClick={() => setMenuOpen(false)}>Find Donors</NavLink>
          <NavLink to="/requests/open" className="navbar__link" onClick={() => setMenuOpen(false)}>Requests</NavLink>

          {isAuthenticated() ? (
            <>
              <NavLink to="/dashboard" className="navbar__link" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
              {isAdmin() && (
                <NavLink to="/admin" className="navbar__link" onClick={() => setMenuOpen(false)}>Admin</NavLink>
              )}
              <div className="navbar__divider" />
              <span className="navbar__user">
                <span className="navbar__avatar">{user?.fullName?.[0]}</span>
                {user?.fullName?.split(' ')[0]}
              </span>
              <button className="btn btn-ghost navbar__logout" onClick={handleLogout}>Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost" onClick={() => setMenuOpen(false)}>Sign In</Link>
              <Link to="/register-donor" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Become a Donor</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
