import { invite } from '../data/invite'
import { Reveal } from './Section'

export default function Timeline() {
  return (
    <section className="paper px-6 py-24 text-center">
      <Reveal>
        <h2 className="font-serif text-4xl">The Day</h2>
        <p className="caps mt-2">{invite.weekday} · {invite.dateLabel}</p>
        <div className="my-8 text-3xl text-ink">♥</div>
      </Reveal>
      <ol className="relative mx-auto max-w-xs">
        <div className="absolute left-1/2 top-0 h-full w-px bg-ink/25" />
        {invite.timeline.map((e, i) => (
          <Reveal key={e.time} delay={0.05}>
            <li className={`relative mb-10 flex items-center gap-4 ${i % 2 ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <div className="w-1/2"><p className="caps">{e.time}</p><p className="font-serif text-lg leading-snug">{e.title}</p></div>
              <span className="absolute left-1/2 -translate-x-1/2 rounded-full bg-paper px-1 text-2xl">{e.icon}</span>
              <div className="w-1/2" />
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
