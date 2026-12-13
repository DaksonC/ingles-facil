import { motion } from 'motion/react'
import type { StageId } from '../../lib/db/db'
import { STAGES } from './types'

/** Barra estilo CI: cada estágio vira verde quando concluído. */
export function Pipeline({ done, current }: { done: StageId[]; current?: StageId }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-1">
      {STAGES.map((s, i) => {
        const isDone = done.includes(s.id)
        const isCurrent = current === s.id
        return (
          <div key={s.id} className="flex items-center gap-1">
            {i > 0 && (
              <div className="relative h-0.5 w-4 bg-zinc-800 sm:w-6">
                <motion.div className="absolute inset-y-0 left-0 bg-emerald-500" initial={false} animate={{ width: isDone ? '100%' : '0%' }} />
              </div>
            )}
            <motion.div
              initial={false}
              animate={{
                scale: isCurrent ? 1.08 : 1,
                borderColor: isDone ? '#3fb950' : isCurrent ? '#a371f7' : '#3f3f46',
                backgroundColor: isDone ? 'rgba(63,185,80,.15)' : isCurrent ? 'rgba(163,113,247,.15)' : 'rgba(24,24,27,.8)',
              }}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-xs"
              title={`${s.label} · ~${s.minutes} min`}
            >
              {isDone ? (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-emerald-400">
                  ✔
                </motion.span>
              ) : isCurrent ? (
                <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }} className="inline-block text-violet-300">
                  ◌
                </motion.span>
              ) : (
                <span className="text-zinc-600">○</span>
              )}
              <span className={isDone ? 'text-emerald-300' : isCurrent ? 'text-violet-200' : 'text-zinc-500'}>{s.cmd}</span>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}
