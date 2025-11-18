export default function Experience() {
  const roles = [
    {
      company: 'Acme Corp',
      title: 'Senior Frontend Engineer',
      period: '2021 — Present',
      points: [
        'Led migration to TypeScript across 15+ repositories with 0 downtime',
        'Architected micro-frontend strategy enabling independent deployments',
        'Mentored 6 engineers and instituted DX improvements (lint, CI, Storybook)'
      ],
    },
    {
      company: 'Globex',
      title: 'Full‑stack Engineer',
      period: '2018 — 2021',
      points: [
        'Built real-time analytics pipelines processing 50k events/sec',
        'Designed design-system used across 5 products with 100+ components',
        'Improved core web vitals to 95+ across pages'
      ],
    },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">Experience</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {roles.map((role) => (
            <div key={role.company} className="bg-white/5 ring-1 ring-white/10 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">{role.title}</h3>
                <span className="text-sm text-slate-300">{role.period}</span>
              </div>
              <p className="text-slate-300 mt-1">{role.company}</p>
              <ul className="mt-4 list-disc list-inside space-y-2 text-slate-300">
                {role.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
