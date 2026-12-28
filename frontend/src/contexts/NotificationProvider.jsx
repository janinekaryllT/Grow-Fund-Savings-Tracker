import { useCallback, useEffect, useState } from 'react'

import { NotificationContext } from './NotificationContext'

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null)

  const notify = useCallback((message, type = 'success') => {
    setNotification({ message, type })
  }, [])

  useEffect(() => {
    if (!notification) return
    const timer = setTimeout(() => setNotification(null), 5000)
    return () => clearTimeout(timer)
  }, [notification])

  const color = notification?.type === 'error' ? 'alert-error' : 'alert-success'

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <div className="toast toast-top toast-center z-50" role="status">
        {notification && (
          <div className={`alert ${color}`}>
            <span>{notification.message}</span>
            <button className="btn btn-sm" onClick={() => setNotification(null)}>
              Close
            </button>
          </div>
        )}
      </div>
    </NotificationContext.Provider>
  )
}
