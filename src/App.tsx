import { useEffect, useState } from 'react'
import Celebration from './components/Celebration'
import Controls from './components/Controls'
import Countdown from './components/Countdown'
import EnvelopeIntro from './components/EnvelopeIntro'
import InviteCard from './components/InviteCard'
import Rsvp from './components/Rsvp'
import Story from './components/Story'
import Timeline from './components/Timeline'

export default function App() {
  const [opened, setOpened] = useState(false)
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])
  return (
    <div className="mx-auto min-h-svh max-w-[430px] overflow-x-hidden shadow-2xl">
      {!opened && <EnvelopeIntro onOpened={() => setOpened(true)} />}
      <Controls />
      <InviteCard />
      <Countdown />
      <Story />
      <Celebration />
      <Timeline />
      <Rsvp />
    </div>
  )
}
