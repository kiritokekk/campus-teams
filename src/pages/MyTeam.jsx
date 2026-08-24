import { useEffect, useState } from 'react'
import { collection, query, where, getDocs, documentId } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'
import { listenLeaderProjects } from '../lib/firestore'
import Navbar from '../components/Navbar'

export default function MyTeam() {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [members, setMembers] = useState({}) // uid -> user data

  useEffect(() => listenLeaderProjects(user.uid, setProjects), [user])

  useEffect(() => {
    const allIds = [...new Set(projects.flatMap((p) => p.members || []))]
    if (allIds.length === 0) return
    // Firestore 'in' queries are capped at 30 ids; fine for a prototype.
    getDocs(query(collection(db, 'users'), where(documentId(), 'in', allIds.slice(0, 30)))).then((snap) => {
      const map = {}
      snap.forEach((d) => { map[d.id] = d.data() })
      setMembers(map)
    })
  }, [projects])

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="font-display text-2xl font-semibold">My team</h1>
        <div className="mt-6 space-y-4">
          {projects.map((p) => (
            <div key={p.id} className="rounded-lg border border-ink/10 bg-white p-4">
              <h3 className="font-display font-semibold">{p.title}</h3>
              <div className="mt-3 space-y-2">
                {(p.members || []).length === 0 && <p className="text-sm text-ink/50">No members yet.</p>}
                {(p.members || []).map((uid) => (
                  <div key={uid} className="flex items-center justify-between text-sm">
                    <span>{members[uid]?.name || 'Loading…'}</span>
                    <span className="text-ink/40">{(members[uid]?.skills || []).slice(0, 3).join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {projects.length === 0 && <p className="text-sm text-ink/50">Create a project to start building your team.</p>}
        </div>
      </div>
    </div>
  )
}
