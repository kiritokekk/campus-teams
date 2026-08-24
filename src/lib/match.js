// Smart Match Score: what % of a project's required skills the student has.
export function computeMatchScore(studentSkills = [], requiredSkills = []) {
  if (!requiredSkills.length) return 0
  const norm = (arr) => arr.map((s) => s.trim().toLowerCase()).filter(Boolean)
  const studentSet = new Set(norm(studentSkills))
  const required = norm(requiredSkills)
  const overlap = required.filter((skill) => studentSet.has(skill))
  return Math.round((overlap.length / required.length) * 100)
}
