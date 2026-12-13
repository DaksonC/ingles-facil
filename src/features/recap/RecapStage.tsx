import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { MicButton } from '../../ui/MicButton'
import { Panel, StageHeader } from '../../ui/Panel'
import type { StageProps } from '../session/types'
import { buildQuiz } from './quiz'

export function RecapStage({ lesson, onDone }: StageProps) {
  const quiz = useMemo(() => buildQuiz(lesson), [lesson])
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [correct, setCorrect] = useState(0)
  const [diary, setDiary] = useState('')
  const quizDone = idx >= quiz.length
  const q = quiz[idx]

  return (
    <Panel>
      <StageHeader icon="🚀" title="deploy" subtitle="Último check antes do deploy: um quiz rápido e o seu diário falado de hoje." />
      <AnimatePresence mode="wait">
        {!quizDone ? (
          <motion.div key={idx} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
            <p className="mb-1 font-mono text-xs text-zinc-500">
              smoke test {idx + 1}/{quiz.length}
            </p>
            <p className="mb-3 text-xl">🇧🇷 {q.pt}</p>
            <div className="grid gap-2">
              {q.options.map((o, oi) => {
                const isRight = oi === q.answer
                const show = picked !== null
                return (
                  <button
                    key={oi}
                    disabled={show}
                    onClick={() => {
                      setPicked(oi)
                      if (isRight) {
                        sfx.correct()
                        setCorrect((c) => c + 1)
                      } else sfx.wrong()
                      setTimeout(() => {
                        setPicked(null)
                        setIdx((i) => i + 1)
                      }, 900)
                    }}
                    className={`rounded-lg border px-3 py-2 text-left font-mono transition-colors ${
                      show && isRight ? 'border-emerald-500 bg-emerald-500/15' : show && picked === oi ? 'border-rose-500 bg-rose-500/15' : 'border-zinc-700 bg-zinc-800 hover:bg-zinc-700'
                    }`}
                  >
                    {o}
                  </button>
                )
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div key="diary" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <p className="text-sm text-zinc-400">
              Smoke tests: {correct}/{quiz.length} ✔
            </p>
            <div className="rounded-xl bg-zinc-950 p-4">
              <p className="text-lg font-semibold">Diário falado 📓</p>
              <p className="text-sm text-zinc-400">Diga uma frase em inglês sobre o seu dia, usando o padrão de hoje ({lesson.pattern.name}).</p>
            </div>
            <MicButton onResult={setDiary} />
            {diary && <p className="font-mono">“{diary}”</p>}
            <div className="flex justify-end">
              <Button
                variant="ok"
                disabled={!diary}
                onClick={() => {
                  sfx.deploy()
                  onDone({ accuracy: correct / quiz.length, extra: { diary } })
                }}
              >
                🚀 Deploy to production
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Panel>
  )
}
