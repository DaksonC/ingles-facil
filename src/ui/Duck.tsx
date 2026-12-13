import { AnimatePresence, motion, type TargetAndTransition } from 'motion/react'

export type DuckMood = 'idle' | 'happy' | 'thinking' | 'sad' | 'party'

const moves: Record<DuckMood, TargetAndTransition> = {
  idle: { y: [0, -4, 0], rotate: 0, transition: { repeat: Infinity, duration: 2.4 } },
  happy: { y: [0, -18, 0], rotate: [0, -8, 8, 0], transition: { duration: 0.6 } },
  thinking: { rotate: [0, -6, 0], transition: { repeat: Infinity, duration: 1.8 } },
  sad: { y: 4, rotate: 8, transition: { duration: 0.4 } },
  party: { y: [0, -24, 0, -12, 0], rotate: [0, 360], transition: { duration: 1.2 } },
}

/** Mascote: o pato de borracha que só fala inglês. */
export function Duck({ mood = 'idle', say, size = 72 }: { mood?: DuckMood; say?: string; size?: number }) {
  return (
    <div className="flex items-end gap-2">
      <motion.svg key={mood} width={size} height={size} viewBox="0 0 100 100" animate={moves[mood]} aria-label="Duck mascot">
        <ellipse cx="50" cy="92" rx="30" ry="4" fill="rgba(0,0,0,.35)" />
        <path d="M18 62 Q16 86 50 88 Q86 88 84 62 Q82 46 62 48 L30 50 Q18 50 18 62 Z" fill="#facc15" />
        <circle cx="58" cy="34" r="20" fill="#facc15" />
        <path d="M74 36 L94 40 L74 46 Z" fill="#fb923c" />
        <circle cx="64" cy="30" r="4" fill="#18181b" />
        {mood === 'sad' && <path d="M58 22 L70 26" stroke="#18181b" strokeWidth="2.5" />}
        {(mood === 'happy' || mood === 'party') && <circle cx="56" cy="42" r="3.5" fill="#fb7185" opacity=".7" />}
        <path d="M30 64 Q44 74 60 62" stroke="#eab308" strokeWidth="4" fill="none" strokeLinecap="round" />
        {mood === 'party' && <path d="M48 14 L58 -4 L66 16 Z" fill="#a371f7" />}
      </motion.svg>
      <AnimatePresence mode="wait">
        {say && (
          <motion.div
            key={say}
            initial={{ opacity: 0, scale: 0.8, x: -8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="mb-6 max-w-xs rounded-2xl rounded-bl-none bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-900"
          >
            {say}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
