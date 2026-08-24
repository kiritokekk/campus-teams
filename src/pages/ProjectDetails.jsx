import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'
import { sendJoinRequest, listenMyRequests } from '../lib/firestore'
import { computeMatchScore } from '../lib/match'
import Navbar from '../components/Navbar'

export default function ProjectDetails() {
  const { id } = useParams()
  const { user, profile } = useAuth()
  const [project, setProject] = useState(null)
  const [myRequests, setMyRequests] = useState([])
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => onSnapshot(doc(db, 'projects', id), (snap) => {
    setProject(snap.exists() ? { id: snap.id, ...snap.data() } : null)
  }), [id])

  useEffect(() => {
    if (profile.role === 'student') return listenMyRequests(user.uid, setMyRequests)
  }, [user, profile.role])

  if (!project) {
    return (
      <div>
        <Navbar />
        <p className="p-12 text-center text-ink/50">Loading project…</p>
      </div>
    )
  }

  const existingRequest = myRequests.find((r) => r.projectId === project.id)
  const isMember = (project.members || []).includes(user.uid)
  const score = computeMatchScore(profile.skills, project.requiredSkills)

  async function join() {
    await sendJoinRequest({
      projectId: project.id,
      projectTitle: project.title,
      leaderId: project.leaderId,
      studentId: user.uid,
      studentName: profile.name,
      message,
    })
    setSent(true)
  }

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <Link to="/projects" className="text-sm text-signal">← Back to projects</Link>
        <div className="mt-4 rounded-xl border border-ink/10 bg-white p-6">
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-display text-2xl font-semibold">{project.title}</h1>
            {profile.role === 'student' && (
              <span className="shrink-0 rounded-full bg-match-light px-3 py-1 text-sm font-semibold text-match">
                {score}% match
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-ink/50">Led by {project.leaderName}</p>
          <p className="mt-4 text-ink/80">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(project.requiredSkills || []).map((s) => (
              <span key={s} className="rounded-full bg-signal-light px-2.5 py-1 text-xs text-signal-dark">{s}</span>
            ))}
          </div>

          {profile.role === 'student' && (
            <div className="mt-6 border-t border-ink/10 pt-6">
              {isMember && <p className="text-sm font-medium text-success">You're on this team ✓</p>}
              {!isMember && existingRequest && (
                <p className="text-sm text-ink/60">
                  Request status: <span className="font-semibold capitalize">{existingRequest.status}</span>
                </p>
              )}
              {!isMember && !existingRequest && !sent && (
                <div className="space-y-3">
                  <textarea
                    value={message} onChange={(e) => setMessage(e.target.value)}
                    placeholder="Optional note to the team leader…"
                    className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
                    rows={3}
                  />
                  <button onClick={join} className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">
                    Send join request
                  </button>
                </div>
              )}
              {sent && <p className="text-sm text-success">Request sent ✓</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
