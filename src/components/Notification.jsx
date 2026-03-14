import React, { useEffect } from 'react'
import './Notification.css'

export default function Notification({ message, type = 'info', onClose, duration = 4000 }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [message, onClose, duration])

  if (!message) return null

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' }

  return (
    <div className={`notification notification--${type}`} role="alert">
      <span className="notification__icon">{icons[type]}</span>
      <span className="notification__msg">{message}</span>
      <button className="notification__close" onClick={onClose}>✕</button>
    </div>
  )
}

// Simple hook-based manager
export function useNotification() {
  const [notif, setNotif] = React.useState(null)
  const show = (message, type = 'info') => setNotif({ message, type })
  const clear = () => setNotif(null)
  return { notif, show, clear }
}
