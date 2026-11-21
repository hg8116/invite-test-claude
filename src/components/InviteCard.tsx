import { invite } from '../data/invite'
import CoastArt from './art/CoastArt'
import { Reveal } from './Section'

export default function InviteCard() {
  const d = invite.date
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden p-7">
      <CoastArt className="absolute inset-0 size-full" />
      <div className="paper relative w-full px-8 py-14 text-center shadow-[0_10px_40px_rgba(30,30,70,.35)]">
        <Reveal>
          <h1 className="font-serif text-5xl leading-tight">
            {invite.partner1}
            <span className="block font-script text-3xl text-blush">&amp;</span>
            {invite.partner2}
          </h1>
          <p className="mt-6 font-serif text-lg italic">{invite.intro}</p>
          <div className="my-8">
            <p className="caps">{invite.weekday}</p>
            <p className="font-serif text-7xl">{d.getDate()}</p>
            <p className="caps">{d.toLocaleString('en', { month: 'long', year: 'numeric' })}</p>
          </div>
          <p className="caps">{invite.venue}</p>
        </Reveal>
      </div>
    </section>
  )
}
