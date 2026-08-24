import { Link } from 'react-router-dom'

export default function RoleSelect() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-10 px-4 text-center">
      <div>
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Campus<span className="text-signal">Teams</span>
        </h1>
        <p className="mt-3 max-w-md text-ink/60">
          Find the project team that fits your skills, or build a team from students who fit yours.
        </p>
      </div>
      <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
        <Link
          to="/register?role=student"
          className="rounded-xl border border-ink/10 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-2 text-2xl">🎓</div>
          <h2 className="font-display text-lg font-semibold">I'm a Student</h2>
          <p className="mt-1 text-sm text-ink/60">Browse projects, get matched by skill, and request to join.</p>
        </Link>
        <Link
          to="/register?role=leader"
          className="rounded-xl border border-ink/10 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-2 text-2xl">🧭</div>
          <h2 className="font-display text-lg font-semibold">I'm a Team Leader</h2>
          <p className="mt-1 text-sm text-ink/60">Post projects, review requests, and manage your team.</p>
        </Link>
      </div>
      <p className="text-sm text-ink/50">
        Already have an account? <Link to="/login" className="font-medium text-signal">Log in</Link>
      </p>
    </div>
  )
}
