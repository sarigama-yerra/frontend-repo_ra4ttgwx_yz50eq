export default function Skills() {
  const skills = [
    { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Redux', 'Tailwind', 'Framer Motion'] },
    { group: 'Backend', items: ['Node.js', 'FastAPI', 'GraphQL', 'tRPC', 'Postgres', 'MongoDB'] },
    { group: 'DevOps', items: ['Docker', 'Kubernetes', 'Terraform', 'Vercel', 'AWS', 'CI/CD'] },
  ]

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">Skills</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((s) => (
            <div key={s.group} className="bg-white/5 ring-1 ring-white/10 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3">{s.group}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span key={item} className="px-2 py-1 rounded bg-white/10 text-xs text-blue-200 ring-1 ring-white/10">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
