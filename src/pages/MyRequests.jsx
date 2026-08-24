import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenMyRequests } from '../lib/firestore'
import Navbar from '../components/Navbar'

const statusStyle = {
  pending: 'bg-match-light text-match',
  accepted: 'bg-success/10 text-success',
  rejected: 'bg-danger/10 text-danger',
}

export default function MyRequests() {
  const { user } = useAuth()
  const [requests, setRequests] = useState([])

  useEffect(() => listenMyRequests(user.uid, setRequests), [user])

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="font-display text-2xl font-semibold">My requests</h1>
        <div className="mt-6 space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-lg border border-ink/10 bg-white p-4">
              <span className="font-medium">{r.projectTitle}</span>
              <span className={'rounded-full px-3 py-1 text-xs font-semibold capitalize ' + statusStyle[r.status]}>
                {r.status}
              </span>
            </div>
          ))}
          {requests.length === 0 && <p className="text-sm text-ink/50">You haven't requested to join any projects yet.</p>}
        </div>
      </div>
    </div>
  )
}
