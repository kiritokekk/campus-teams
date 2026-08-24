import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [params] = useSearchParams()
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    role: params.get('role') === 'leader' ? 'leader' : 'student',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-xl border border-ink/10 bg-white p-8 shadow-sm">
        <h1 className="font-display text-xl font-semibold">Create your account</h1>
        <div className="mt-6 grid grid-cols-2 gap-2">
          {['student', 'leader'].map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setForm({ ...form, role: r })}
              className={
                'rounded-md border px-3 py-2 text-sm font-medium capitalize transition ' +
                (form.role === r ? 'border-signal bg-signal-light text-signal-dark' : 'border-ink/15 text-ink/60')
              }
            >
              {r === 'leader' ? 'Team leader' : r}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          <input
            required placeholder="Full name" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
          />
          <input
            required type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
          />
          <input
            required type="password" placeholder="Password (min 6 characters)" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
          />
        </div>
        {error && <p className="mt-3 text-sm text-danger">{error}</p>}
        <button
          disabled={busy}
          className="mt-5 w-full rounded-md bg-signal py-2.5 text-sm font-semibold text-white transition hover:bg-signal-dark disabled:opacity-60"
        >
          {busy ? 'Creating account…' : 'Create account'}
        </button>
        <p className="mt-4 text-center text-sm text-ink/50">
          Already have an account? <Link to="/login" className="font-medium text-signal">Log in</Link>
        </p>
      </form>
    </div>
  )
}
