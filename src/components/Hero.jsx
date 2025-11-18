import { ArrowRight, Code2 } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(59,130,246,0.25)_0%,rgba(2,6,23,0)_70%)]" />
      </div>
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-blue-200 text-sm ring-1 ring-white/10 mb-6">
              <Code2 size={16} /> Senior Web Developer
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              I build fast, delightful web apps
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Specialized in React, TypeScript, Node.js and cloud-native architectures. I design, build and scale products that users love.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a href="#projects" className="px-5 py-3 rounded-lg bg-white text-slate-900 font-medium hover:-translate-y-0.5 transition-all inline-flex items-center gap-2">
                View projects <ArrowRight size={18} />
              </a>
              <a href="#contact" className="px-5 py-3 rounded-lg bg-white/10 text-white font-medium hover:bg-white/20 transition-colors">
                Get in touch
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-slate-400">
              <div>
                <div className="text-white font-semibold text-xl">12+</div>
                <div className="text-sm">Years experience</div>
              </div>
              <div>
                <div className="text-white font-semibold text-xl">40+</div>
                <div className="text-sm">Projects shipped</div>
              </div>
              <div>
                <div className="text-white font-semibold text-xl">5</div>
                <div className="text-sm">Teams led</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 ring-1 ring-white/10 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_100%_0%,rgba(59,130,246,0.4)_0%,rgba(2,6,23,0)_60%)]" />
              <img src="https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1400&auto=format&fit=crop" alt="Developer at work" className="w-full h-full object-cover mix-blend-overlay" />
            </div>
            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-2xl bg-blue-500/30 blur-2xl" />
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-2xl bg-indigo-500/30 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
