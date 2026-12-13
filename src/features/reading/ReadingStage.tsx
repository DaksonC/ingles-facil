import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { speak } from '../../lib/speech/tts'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { Panel, StageHeader } from '../../ui/Panel'
import { SpeakButton } from '../../ui/SpeakButton'
import { useAppSettings } from '../../ui/settings-context'
import type { StageProps } from '../session/types'
import { segmentText } from './segment'

export function ReadingStage({ lesson, onDone }: StageProps) {
  const settings = useAppSettings()
  const { reading } = lesson
  const segments = useMemo(() => segmentText(reading.text, reading.glossary), [reading])
  const [selected, setSelected] = useState<{ text: string; meaning?: string } | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>(() => reading.questions.map(() => null))

  const allAnswered = answers.every((a) => a !== null)
  const correct = answers.filter((a, i) => a === reading.questions[i].answer).length

  return (
    <Panel>
      <StageHeader icon="📖" title="read" subtitle="Leia o texto. Toque em qualquer palavra para ouvir e ver a tradução. Depois responda às perguntas." />
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-mono text-lg text-emerald-300"># {reading.title}</h3>
          <SpeakButton text={reading.text} label="Ouvir texto" />
        </div>
        <p className="text-lg leading-9">
          {segments.map((s, i) =>
            s.word ? (
              <motion.button
                key={i}
                whileHover={{ y: -2 }}
                onClick={() => {
                  setSelected({ text: s.text, meaning: s.meaning })
                  speak(s.text, { rate: settings.rate * 0.9, voiceURI: settings.voiceURI })
                }}
                className={`rounded px-0.5 ${s.meaning ? 'underline decoration-violet-400/60 decoration-dotted underline-offset-4' : ''} ${
                  selected?.text === s.text ? 'bg-violet-500/30' : 'hover:bg-zinc-800'
                }`}
              >
                {s.text}
              </motion.button>
            ) : (
              <span key={i}>{s.text}</span>
            ),
          )}
        </p>
        <AnimatePresence>
          {selected && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-lg bg-violet-500/10 px-3 py-2 text-sm">
              <b className="font-mono">{selected.text}</b> → {selected.meaning ?? <span className="text-zinc-400">(sem tradução no glossário; ouça e tente pelo contexto)</span>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 space-y-4">
        {reading.questions.map((q, qi) => (
          <div key={qi}>
            <p className="mb-2 font-medium">
              {qi + 1}. {q.q}
            </p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt, oi) => {
                const chosen = answers[qi] === oi
                const answered = answers[qi] !== null
                const isRight = oi === q.answer
                return (
                  <motion.button
                    key={oi}
                    disabled={answered}
                    onClick={() => {
                      isRight ? sfx.correct() : sfx.wrong()
                      setAnswers((a) => a.map((x, i) => (i === qi ? oi : x)))
                    }}
                    animate={chosen && !isRight ? { x: [0, -8, 8, -4, 0] } : {}}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                      answered && isRight
                        ? 'border-emerald-500 bg-emerald-500/15'
                        : chosen
                          ? 'border-rose-500 bg-rose-500/15'
                          : 'border-zinc-700 bg-zinc-800 hover:bg-zinc-700'
                    }`}
                  >
                    {opt}
                  </motion.button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {allAnswered && (
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm text-zinc-400">
            {correct}/{reading.questions.length} corretas
          </p>
          <Button onClick={() => onDone({ accuracy: correct / reading.questions.length })}>Próximo estágio →</Button>
        </div>
      )}
    </Panel>
  )
}
