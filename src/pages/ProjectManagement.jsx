import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenLeaderProjects, createProject, updateProject, deleteProject } from '../lib/firestore'
import Navbar from '../components/Navbar'
import Modal from '../components/Modal'

const emptyForm = { title: '', description: '', requiredSkills: '' }

export default function ProjectManagement() {
  const { user, profile } = useAuth()
  const [projects, setProjects] = useState([])
  const [editing, setEditing] = useState(null) // null | 'new' | project
  const [form, setForm] = useState(emptyForm)

  useEffect(() => listenLeaderProjects(user.uid, setProjects), [user])

  function openNew() {
    setForm(emptyForm)
    setEditing('new')
  }

  function openEdit(p) {
    setForm({ title: p.title, description: p.description, requiredSkills: (p.requiredSkills || []).join(', ') })
    setEditing(p)
  }

  async function save(e) {
    e.preventDefault()
    const payload = {
      title: form.title,
      description: form.description,
      requiredSkills: form.requiredSkills.split(',').map((s) => s.trim()).filter(Boolean),
    }
    if (editing === 'new') {
      await createProject({ ...payload, leaderId: user.uid, leaderName: profile.name })
    } else {
      await updateProject(editing.id, payload)
    }
    setEditing(null)
  }

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold">Your projects</h1>
          <button onClick={openNew} className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">
            + New project
          </button>
        </div>
        <div className="mt-6 space-y-3">
          {projects.map((p) => (
            <div key={p.id} className="rounded-lg border border-ink/10 bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{p.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(p.requiredSkills || []).map((s) => (
                      <span key={s} className="rounded-full bg-signal-light px-2 py-0.5 text-xs text-signal-dark">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => openEdit(p)} className="rounded-md border border-ink/15 px-3 py-1.5 text-xs hover:bg-ink/5">Edit</button>
                  <button
                    onClick={() => window.confirm('Delete this project?') && deleteProject(p.id)}
                    className="rounded-md border border-danger/30 px-3 py-1.5 text-xs text-danger hover:bg-danger/5"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {projects.length === 0 && <p className="text-sm text-ink/50">You haven't created a project yet.</p>}
        </div>
      </div>

      {editing && (
        <Modal title={editing === 'new' ? 'Create project' : 'Edit project'} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="space-y-3">
            <input
              required placeholder="Project title" value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
            />
            <textarea
              required placeholder="Description" rows={3} value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
            />
            <input
              placeholder="Required skills, comma separated" value={form.requiredSkills}
              onChange={(e) => setForm({ ...form, requiredSkills: e.target.value })}
              className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
            />
            <button className="w-full rounded-md bg-signal py-2.5 text-sm font-semibold text-white hover:bg-signal-dark">
              {editing === 'new' ? 'Create project' : 'Save changes'}
            </button>
          </form>
        </Modal>
      )}
    </div>
  )
}
