import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenRequestsForLeader, respondToRequest } from '../lib/firestore'
import Navbar from '../components/Navbar'

export default function ManageRequests() {
  const { user } = useAuth()
  const [requests, setRequests] = useState([])

  useEffect(() => listenRequestsForLeader(user.uid, setRequests), [user])

  const pending = requests.filter((r) => r.status === 'pending')
  const resolved = requests.filter((r) => r.status !== 'pending')

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="font-display text-2xl font-semibold">Manage requests</h1>

        <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-ink/40">Pending</h2>
        <div className="mt-3 space-y-3">
          {pending.map((r) => (
            <div key={r.id} className="rounded-lg border border-ink/10 bg-white p-4">
              <p className="font-medium">{r.studentName} → {r.projectTitle}</p>
              {r.message && <p className="mt-1 text-sm text-ink/60">"{r.message}"</p>}
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => respondToRequest(r, true)}
                  className="rounded-md bg-success px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                >
                  Accept
                </button>
                <button
                  onClick={() => respondToRequest(r, false)}
                  className="rounded-md border border-danger/30 px-3 py-1.5 text-xs font-semibold text-danger hover:bg-danger/5"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
          {pending.length === 0 && <p className="text-sm text-ink/50">No pending requests.</p>}
        </div>

        {resolved.length > 0 && (
          <>
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-ink/40">Resolved</h2>
            <div className="mt-3 space-y-2">
              {resolved.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-lg border border-ink/10 bg-white p-3 text-sm">
                  <span>{r.studentName} → {r.projectTitle}</span>
                  <span className={'font-semibold capitalize ' + (r.status === 'accepted' ? 'text-success' : 'text-danger')}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
