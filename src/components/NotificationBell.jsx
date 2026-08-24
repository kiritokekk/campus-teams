import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenNotifications, markNotificationRead } from '../lib/firestore'

export default function NotificationBell() {
  const { user } = useAuth()
  const [notifs, setNotifs] = useState([])
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!user) return
    return listenNotifications(user.uid, setNotifs)
  }, [user])

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const unread = notifs.filter((n) => !n.read).length

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-full p-2 text-ink/70 transition hover:bg-ink/5"
        aria-label="Notifications"
      >
        🔔
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-semibold text-white">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-lg border border-ink/10 bg-white shadow-lg">
          <div className="border-b border-ink/10 px-4 py-2 text-sm font-semibold">Notifications</div>
          <div className="max-h-80 overflow-y-auto">
            {notifs.length === 0 && (
              <p className="px-4 py-6 text-center text-sm text-ink/50">Nothing yet.</p>
            )}
            {notifs.map((n) => (
              <button
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={
                  'block w-full border-b border-ink/5 px-4 py-3 text-left text-sm last:border-0 hover:bg-ink/5 ' +
                  (n.read ? 'text-ink/50' : 'font-medium text-ink')
                }
              >
                {n.message}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
