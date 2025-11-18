import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="py-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 text-sm text-slate-400 flex items-center justify-between">
          <p>© {new Date().getFullYear()} Senior Web Developer. All rights reserved.</p>
          <a href="#home" className="hover:text-white">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
