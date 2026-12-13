import { useState } from 'react'
import { motion } from 'motion/react'
import { speak } from '../lib/speech/tts'
import { useAppSettings } from './settings-context'

export function SpeakButton({ text, rate, label, className = '' }: { text: string; rate?: number; label?: string; className?: string }) {
  const settings = useAppSettings()
  const [playing, setPlaying] = useState(false)
  return (
    <motion.button
      type="button"
      title="Ouvir"
      whileTap={{ scale: 0.9 }}
      onClick={async () => {
        setPlaying(true)
        await speak(text, { rate: rate ?? settings.rate, voiceURI: settings.voiceURI })
        setPlaying(false)
      }}
      className={`inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2 py-1 text-sm hover:bg-zinc-700 ${className}`}
    >
      <motion.span animate={playing ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ repeat: playing ? Infinity : 0, duration: 0.6 }}>
        🔊
      </motion.span>
      {label && <span>{label}</span>}
    </motion.button>
  )
}
