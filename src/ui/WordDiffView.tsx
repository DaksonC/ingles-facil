import { motion } from 'motion/react'
import type { DiffResult } from '../lib/text'

export function WordDiffView({ diff }: { diff: DiffResult }) {
  const color = diff.score >= 85 ? 'text-emerald-400' : diff.score >= 60 ? 'text-amber-400' : 'text-rose-400'
  return (
    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
      {diff.words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          className={`rounded px-1 font-mono ${w.ok ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300 line-through decoration-rose-400/60'}`}
        >
          {w.word}
        </motion.span>
      ))}
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className={`ml-2 font-mono text-lg font-bold ${color}`}>
        {diff.score}%
      </motion.span>
    </div>
  )
}
