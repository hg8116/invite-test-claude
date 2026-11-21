import { useEffect, useState } from 'react'
import { invite } from '../data/invite'
import { Reveal } from './Section'

function diff() {
  const ms = Math.max(0, invite.date.getTime() - Date.now())
  return {
    Days: Math.floor(ms / 864e5),
    Hours: Math.floor(ms / 36e5) % 24,
    Minutes: Math.floor(ms / 6e4) % 60,
    Seconds: Math.floor(ms / 1e3) % 60,
  }
}

export default function Countdown() {
  const [t, setT] = useState(diff)
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <section className="paper px-6 py-20 text-center">
      <Reveal>
        <h2 className="font-serif text-4xl">Countdown</h2>
        <p className="caps mt-2">until {invite.dateLabel}</p>
        <div className="mx-auto mt-10 grid max-w-xs grid-cols-2 gap-4 rounded-sm border-4 border-double border-sea/50 p-6">
          {Object.entries(t).map(([k, v]) => (
            <div key={k}>
              <p className="font-serif text-5xl tabular-nums">{v}</p>
              <p className="caps">{k}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
