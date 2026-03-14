import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import Home from '../pages/Home'
import Login from '../pages/Login'
import RegisterDonor from '../pages/RegisterDonor'
import SearchBlood from '../pages/SearchBlood'
import RequestBlood from '../pages/RequestBlood'
import Dashboard from '../pages/Dashboard'
import AdminPanel from '../pages/AdminPanel'
import OpenRequests from '../pages/OpenRequests'

function RequireAuth({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()
  if (loading) return null
  if (!isAuthenticated()) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

function RequireAdmin({ children }) {
  const { isAdmin, loading } = useAuth()
  if (loading) return null
  if (!isAdmin()) return <Navigate to="/dashboard" replace />
  return children
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register-donor" element={<RegisterDonor />} />
      <Route path="/search" element={<SearchBlood />} />
      <Route path="/requests/open" element={<OpenRequests />} />

      <Route path="/request-blood" element={
        <RequireAuth><RequestBlood /></RequireAuth>
      } />

      <Route path="/dashboard" element={
        <RequireAuth><Dashboard /></RequireAuth>
      } />

      <Route path="/admin" element={
        <RequireAuth><RequireAdmin><AdminPanel /></RequireAdmin></RequireAuth>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
