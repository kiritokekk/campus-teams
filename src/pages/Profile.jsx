import { useState } from 'react'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

function TagInput({ label, values, onChange, placeholder }) {
  const [draft, setDraft] = useState('')

  function add() {
    const v = draft.trim()
    if (v && !values.includes(v)) onChange([...values, v])
    setDraft('')
  }

  return (
    <div>
      <label className="text-sm font-medium text-ink/70">{label}</label>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.map((v) => (
          <span key={v} className="flex items-center gap-1 rounded-full bg-signal-light px-3 py-1 text-xs text-signal-dark">
            {v}
            <button type="button" onClick={() => onChange(values.filter((x) => x !== v))} className="text-signal-dark/60 hover:text-signal-dark">✕</button>
          </span>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add() } }}
          className="flex-1 rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
        />
        <button type="button" onClick={add} className="rounded-md border border-ink/15 px-3 py-2 text-sm hover:bg-ink/5">Add</button>
      </div>
    </div>
  )
}

export default function Profile() {
  const { user, profile } = useAuth()
  const [name, setName] = useState(profile.name)
  const [skills, setSkills] = useState(profile.skills || [])
  const [interests, setInterests] = useState(profile.interests || [])
  const [saved, setSaved] = useState(false)

  async function save(e) {
    e.preventDefault()
    await updateDoc(doc(db, 'users', user.uid), { name, skills, interests })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-xl px-6 py-12">
        <h1 className="font-display text-2xl font-semibold">Your profile</h1>
        <form onSubmit={save} className="mt-6 space-y-6 rounded-xl border border-ink/10 bg-white p-6">
          <div>
            <label className="text-sm font-medium text-ink/70">Name</label>
            <input
              value={name} onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>
          <TagInput label="Skills" values={skills} onChange={setSkills} placeholder="e.g. React, Figma, Python" />
          <TagInput label="Interests" values={interests} onChange={setInterests} placeholder="e.g. Climate tech, EdTech" />
          <button className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">
            Save changes
          </button>
          {saved && <span className="ml-3 text-sm text-success">Saved ✓</span>}
        </form>
      </div>
    </div>
  )
}
