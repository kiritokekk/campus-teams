import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

const studentTiles = [
  { to: '/profile', icon: '👤', title: 'Profile Management', desc: 'View or edit your profile, skills & interests.' },
  { to: '/projects', icon: '🔍', title: 'Browse Projects', desc: 'Search, filter, and view matched projects.' },
  { to: '/requests', icon: '📨', title: 'Join Requests', desc: 'Send requests and track their status.' },
]

const leaderTiles = [
  { to: '/manage-projects', icon: '📁', title: 'Project Management', desc: 'Create, edit or delete your projects.' },
  { to: '/manage-requests', icon: '👥', title: 'Manage Requests', desc: 'Accept or reject join requests.' },
  { to: '/my-team', icon: '🧑\u200d🤝\u200d🧑', title: 'My Team', desc: 'See who is on each of your project teams.' },
]

export default function Dashboard() {
  const { profile } = useAuth()
  const tiles = profile.role === 'leader' ? leaderTiles : studentTiles

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="font-display text-2xl font-semibold">
          Welcome back, {profile.name.split(' ')[0]} 👋
        </h1>
        <p className="mt-1 text-ink/60 capitalize">{profile.role} dashboard</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {tiles.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="rounded-xl border border-ink/10 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="text-2xl">{t.icon}</div>
              <h3 className="mt-3 font-display font-semibold">{t.title}</h3>
              <p className="mt-1 text-sm text-ink/60">{t.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
