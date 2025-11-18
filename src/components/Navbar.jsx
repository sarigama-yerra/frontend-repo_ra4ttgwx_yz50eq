import { useState, useEffect } from 'react'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'

const NavLink = ({ href, children, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all"
  >
    {children}
  </a>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'backdrop-blur bg-slate-900/70 border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30" />
            <span className="text-white font-semibold tracking-tight group-hover:opacity-90">Senior Dev</span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="mailto:me@example.com" className="p-2 text-slate-300 hover:text-white"><Mail size={18} /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 text-slate-300 hover:text-white"><Github size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 text-slate-300 hover:text-white"><Linkedin size={18} /></a>
            <a href="#contact" className="ml-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm transition-colors">Hire me</a>
          </div>

          <button className="md:hidden p-2 text-slate-200" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/5">
          <div className="px-4 py-3 flex flex-col">
            {['projects','experience','skills','about','contact'].map((s) => (
              <a key={s} href={`#${s}`} onClick={close} className="py-2 text-slate-300 hover:text-white">{s[0].toUpperCase()+s.slice(1)}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
