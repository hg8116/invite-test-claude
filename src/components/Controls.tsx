import { useState } from 'react'

export default function Controls() {
  const [muted, setMuted] = useState(true)
  return (
    <>
      <div className="caps fixed right-4 top-4 z-40 rounded-full bg-white/70 px-3 py-1 backdrop-blur">EN</div>
      <button
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        onClick={() => setMuted(m => !m)}
        className="fixed bottom-4 right-4 z-40 size-10 rounded-full bg-white/70 backdrop-blur"
      >{muted ? '🔇' : '🔊'}</button>
    </>
  )
}
