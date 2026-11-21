import { useState } from 'react'
import { invite } from '../data/invite'

export default function Rsvp() {
  const [sent, setSent] = useState(false)
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = [...f.entries()].map(([k, v]) => `${k}: ${v}`).join('\n')
    // TODO: swap for Formspree/Supabase endpoint
    window.location.href = `mailto:${invite.rsvpEmail}?subject=RSVP&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const field = 'w-full border-b border-ink/40 bg-transparent py-2 font-serif text-lg outline-none focus:border-sea'
  return (
    <section id="rsvp" className="paper px-8 py-24 text-center">
      <h2 className="font-serif text-4xl">RSVP</h2>
      {sent ? <p className="mt-8 text-lg">Thank you! 💌</p> : (
        <form onSubmit={submit} className="mx-auto mt-8 max-w-xs space-y-5 text-left">
          <input name="name" required placeholder="Full name" className={field} />
          <select name="attending" className={field}><option>Joyfully accept</option><option>Regretfully decline</option></select>
          <input name="guests" type="number" min={1} defaultValue={1} className={field} />
          <input name="dietary" placeholder="Dietary notes" className={field} />
          <button className="caps w-full bg-ink py-3 text-white">Send</button>
        </form>
      )}
    </section>
  )
}
