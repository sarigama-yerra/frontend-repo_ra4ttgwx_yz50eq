import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'Realtime Collaboration Suite',
    description: 'Docs, whiteboards, and comments with CRDT sync and offline-first architecture.',
    tags: ['React', 'TypeScript', 'WebSocket', 'CRDT'],
    image: 'https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxSZWFsdGltZSUyMENvbGxhYm9yYXRpb24lMjBTdWl0ZXxlbnwwfDB8fHwxNzYzNDgyNDU3fDA&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80',
    live: '#',
    repo: '#',
  },
  {
    title: 'E-commerce Platform',
    description: 'Headless storefront with Next.js, Stripe, and CMS integration at scale.',
    tags: ['Next.js', 'Stripe', 'Prisma', 'Postgres'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop',
    live: '#',
    repo: '#',
  },
  {
    title: 'Analytics Dashboard',
    description: 'Real-time dashboards with server-driven charts and role-based access control.',
    tags: ['Node', 'tRPC', 'ClickHouse', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxBbmFseXRpY3MlMjBEYXNoYm9hcmR8ZW58MHwwfHx8MTc2MzQ4MjQ1OHww&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80',
    live: '#',
    repo: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Selected Projects</h2>
          <a href="#" className="text-sm text-slate-300 hover:text-white">See all →</a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="group bg-white/5 rounded-xl overflow-hidden ring-1 ring-white/10 hover:ring-white/20 transition-all">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={p.image} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-1 rounded bg-white/10 text-xs text-blue-200 ring-1 ring-white/10">{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <a href={p.live} className="inline-flex items-center gap-1 text-sm text-white/90 hover:text-white"><ExternalLink size={16} /> Live</a>
                  <a href={p.repo} className="inline-flex items-center gap-1 text-sm text-white/90 hover:text-white"><Github size={16} /> Code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
