import { motion } from 'framer-motion'
import { useState } from 'react'
import CoastArt from './art/CoastArt'
import Ribbon, { Bow } from './art/Ribbon'

export default function EnvelopeIntro({ onOpened }: { onOpened: () => void }) {
  const [stage, setStage] = useState<'closed' | 'untied' | 'open'>('closed')

  const open = () => {
    if (stage !== 'closed') return
    setStage('untied')            // ribbon unties
    setTimeout(() => setStage('open'), 900)  // flap lifts, envelope slides away
    setTimeout(onOpened, 2600)
  }

  const flapOpen = stage !== 'closed'
  return (
    <motion.div
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden bg-[#e9e4ee]"
      style={{ perspective: 1400 }}
      animate={{ y: stage === 'open' ? '105%' : 0 }}
      transition={{ delay: 0.9, duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      onClick={open}
      role="button"
      aria-label="Open invitation"
    >
      {/* envelope front: the painting */}
      <CoastArt className="absolute inset-0 size-full" />

      {/* flap: textured paper triangle hinged at the top */}
      <motion.div
        className="paper absolute inset-x-0 top-0 h-[52%] shadow-2xl"
        style={{ transformOrigin: 'top center', clipPath: 'polygon(0 0,100% 0,50% 100%)', backfaceVisibility: 'hidden' }}
        animate={{ rotateX: flapOpen ? -178 : 0 }}
        transition={{ delay: flapOpen ? 0.5 : 0, duration: 1, ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
      </motion.div>

      {/* diagonal ribbon + bow */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[26%] -translate-x-1/2 -translate-y-1/2 origin-center"
        style={{ rotate: -22 }}
        animate={stage === 'closed' ? { opacity: 1 } : { opacity: 0, scaleY: 1.1 }}
        transition={{ duration: 0.7 }}
      >
        <Ribbon className="size-full" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[44%] w-44 -translate-x-1/2 -translate-y-1/2"
        animate={stage === 'closed' ? { scale: 1, rotate: -4, opacity: 1 } : { scale: 1.35, rotate: 12, opacity: 0, y: 30 }}
        transition={{ duration: 0.7 }}
      >
        <Bow className="w-full" />
      </motion.div>

      <motion.p
        className="caps absolute inset-x-0 bottom-10 text-center text-white drop-shadow"
        animate={{ opacity: stage === 'closed' ? [0.4, 1, 0.4] : 0 }}
        transition={stage === 'closed' ? { repeat: Infinity, duration: 2.4 } : { duration: 0.3 }}
      >
        Tap to open
      </motion.p>
    </motion.div>
  )
}
