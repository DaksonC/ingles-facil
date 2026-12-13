import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { setMeta, type PlacementResult } from '../../lib/db/progress'
import { dayKey } from '../../lib/date'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { Duck } from '../../ui/Duck'
import { Panel, StageHeader } from '../../ui/Panel'
import { estimateLevel, placementQuestions } from './placement'

export function Placement({ onExit }: { onExit: () => void }) {
  const qs = placementQuestions
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => qs.map(() => null))
  const [result, setResult] = useState<PlacementResult | null>(null)

  const choose = async (oi: number) => {
    sfx.click()
    const a = answers.map((x, i) => (i === idx ? oi : x))
    setAnswers(a)
    if (idx + 1 < qs.length) {
      setIdx(idx + 1)
      return
    }
    const score = a.filter((x, i) => x === qs[i].answer).length
    const r: PlacementResult = { date: dayKey(), score, total: qs.length, level: estimateLevel(a) }
    await setMeta('placement', r)
    sfx.deploy()
    setResult(r)
  }

  return (
    <Panel>
      <StageHeader icon="🧭" title="placement test" subtitle="12 perguntas rápidas. Se não souber, chute: é só para marcar o ponto de partida." />
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="mb-3 h-1.5 overflow-hidden rounded bg-zinc-800">
              <motion.div className="h-full bg-violet-500" animate={{ width: `${(idx / qs.length) * 100}%` }} />
            </div>
            <p className="mb-4 font-mono text-xl">{qs[idx].q}</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {qs[idx].options.map((o, oi) => (
                <Button key={oi} variant="ghost" onClick={() => choose(oi)}>
                  {o}
                </Button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4 text-center">
            <div className="flex justify-center">
              <Duck mood="happy" say="Thanks! Now I know where to start." />
            </div>
            <p className="text-3xl font-bold">{result.level}</p>
            <p className="text-zinc-400">
              {result.score}/{result.total} acertos. O currículo começa pelo básico para automatizar as frases; vamos refazer este teste todo mês para comparar.
            </p>
            <Button onClick={onExit}>Voltar ao painel</Button>
          </motion.div>
        )}
      </AnimatePresence>
      {!result && (
        <button onClick={onExit} className="mt-4 text-sm text-zinc-500 hover:text-zinc-300">
          Cancelar
        </button>
      )}
    </Panel>
  )
}
