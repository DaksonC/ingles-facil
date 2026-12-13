import { motion } from 'motion/react'
import type { HeatCell } from './xp'

function shade(xp: number): string {
  if (xp <= 0) return 'bg-zinc-800/70'
  if (xp < 80) return 'bg-emerald-900'
  if (xp < 160) return 'bg-emerald-700'
  if (xp < 230) return 'bg-emerald-500'
  return 'bg-emerald-400'
}

/** Gráfico de contribuições estilo GitHub: um quadrado por dia estudado. */
export function Heatmap({ cols }: { cols: HeatCell[][] }) {
  return (
    <div className="flex gap-1 overflow-x-auto">
      {cols.map((col, ci) => (
        <div key={ci} className="flex flex-col gap-1">
          {col.map((cell, ri) => (
            <motion.div
              key={cell.date}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: (ci * 7 + ri) * 0.002 }}
              title={`${cell.date}: ${cell.xp} XP`}
              className={`h-3 w-3 rounded-sm ${cell.inFuture ? 'bg-transparent' : shade(cell.xp)}`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
