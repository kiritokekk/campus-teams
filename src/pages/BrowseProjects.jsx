import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenAllProjects } from '../lib/firestore'
import { computeMatchScore } from '../lib/match'
import Navbar from '../components/Navbar'
import ProjectCard from '../components/ProjectCard'

export default function BrowseProjects() {
  const { profile } = useAuth()
  const [projects, setProjects] = useState([])
  const [q, setQ] = useState('')
  const [sortByMatch, setSortByMatch] = useState(true)

  useEffect(() => listenAllProjects(setProjects), [])

  const filtered = useMemo(() => {
    let list = projects.filter((p) =>
      (p.title + ' ' + (p.requiredSkills || []).join(' ')).toLowerCase().includes(q.toLowerCase())
    )
    list = list.map((p) => ({ ...p, _score: computeMatchScore(profile.skills, p.requiredSkills) }))
    if (sortByMatch) list.sort((a, b) => b._score - a._score)
    return list
  }, [projects, q, sortByMatch, profile.skills])

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-semibold">Browse projects</h1>
          <label className="flex items-center gap-2 text-sm text-ink/60">
            <input type="checkbox" checked={sortByMatch} onChange={(e) => setSortByMatch(e.target.checked)} />
            Sort by match score
          </label>
        </div>
        <input
          value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title or skill…"
          className="mt-4 w-full rounded-md border border-ink/15 px-4 py-2.5 text-sm outline-none focus:border-signal"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} matchScore={p._score} />
          ))}
          {filtered.length === 0 && (
            <p className="text-sm text-ink/50">No projects match your search yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
