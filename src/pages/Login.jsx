import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form)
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
        <h1 className="font-display text-xl font-semibold">Welcome back</h1>
        <div className="mt-6 space-y-3">
          <input
            required type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
          />
          <input
            required type="password" placeholder="Password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-signal"
          />
        </div>
        {error && <p className="mt-3 text-sm text-danger">{error}</p>}
        <button
          disabled={busy}
          className="mt-5 w-full rounded-md bg-signal py-2.5 text-sm font-semibold text-white transition hover:bg-signal-dark disabled:opacity-60"
        >
          {busy ? 'Logging in…' : 'Log in'}
        </button>
        <p className="mt-4 text-center text-sm text-ink/50">
          New here? <Link to="/register" className="font-medium text-signal">Create an account</Link>
        </p>
      </form>
    </div>
  )
}
