import { invite } from '../data/invite'
import { Reveal } from './Section'

export default function Celebration() {
  return (
    <section className="bg-night px-6 py-24 text-center text-[#e8e2d4]">
      <div className="mx-auto max-w-sm border border-[#e8e2d4]/40 p-8 outline outline-offset-4 outline-[#e8e2d4]/20">
        <Reveal>
          <h2 className="font-serif text-4xl">The Celebration</h2>
          <p className="caps mt-3">{invite.venue}</p>
          <p className="mt-6 text-lg leading-relaxed">{invite.celebration}</p>
          <a href={invite.rsvpUrl} className="caps mt-8 inline-block border border-[#e8e2d4]/60 px-6 py-3 transition hover:bg-[#e8e2d4] hover:text-night">
            RSVP
          </a>
        </Reveal>
      </div>
    </section>
  )
}
