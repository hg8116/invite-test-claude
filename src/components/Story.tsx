import { invite } from '../data/invite'
import { Reveal } from './Section'

export default function Story() {
  return (
    <section className="px-8 py-24 text-center"
      style={{ background: 'linear-gradient(180deg,#f3eef6,#d9d2ea 60%,#c4bbd9)' }}>
      <Reveal><h2 className="font-serif text-4xl">Our Story</h2></Reveal>
      <div className="mt-8 space-y-5 text-lg leading-relaxed">
        {invite.story.map((p, i) => <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>)}
      </div>
      <Reveal>
        <p className="mt-10 font-script text-3xl">{invite.partner1} and {invite.partner2}</p>
      </Reveal>
    </section>
  )
}
