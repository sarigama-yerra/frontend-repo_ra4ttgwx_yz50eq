import { Mail, Send } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Sending...')
    // Fake delay to simulate send
    await new Promise(r => setTimeout(r, 800))
    setStatus('Thanks! I will get back to you shortly.')
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-white mb-4"><Mail size={18}/> Contact</div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input required name="name" placeholder="Your name" className="bg-transparent rounded-lg ring-1 ring-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-white/30" />
              <input required name="email" placeholder="Your email" type="email" className="bg-transparent rounded-lg ring-1 ring-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-white/30" />
            </div>
            <input name="subject" placeholder="Subject" className="w-full bg-transparent rounded-lg ring-1 ring-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-white/30" />
            <textarea required name="message" rows="5" placeholder="Tell me about your project..." className="w-full bg-transparent rounded-lg ring-1 ring-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-white/30" />
            <div className="flex items-center justify-between">
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-slate-900 font-medium hover:-translate-y-0.5 transition-all"><Send size={16}/> Send</button>
              <span className="text-sm text-slate-300">{status}</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
