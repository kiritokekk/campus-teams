import { Link } from 'react-router-dom'

export default function ProjectCard({ project, matchScore }) {
  const members = project.members || []
  return (
    <Link
      to={'/projects/' + project.id}
      className="group flex flex-col gap-3 rounded-xl border border-ink/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-base font-semibold text-ink group-hover:text-signal">
          {project.title}
        </h3>
        {typeof matchScore === 'number' && (
          <span className="shrink-0 rounded-full bg-match-light px-2.5 py-1 text-xs font-semibold text-match">
            {matchScore}% match
          </span>
        )}
      </div>
      <p className="line-clamp-2 text-sm text-ink/60">{project.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {(project.requiredSkills || []).slice(0, 4).map((s) => (
          <span key={s} className="rounded-full bg-signal-light px-2 py-0.5 text-xs text-signal-dark">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between text-xs text-ink/40">
        <span>Led by {project.leaderName}</span>
        <span>{members.length} member{members.length === 1 ? '' : 's'}</span>
      </div>
    </Link>
  )
}
