import { useState } from 'react'
import { motion } from 'motion/react'
import { speak } from '../../lib/speech/tts'
import { sameSentence, wordDiff, type DiffResult } from '../../lib/text'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { Panel, StageHeader } from '../../ui/Panel'
import { WordDiffView } from '../../ui/WordDiffView'
import { useAppSettings } from '../../ui/settings-context'
import type { StageProps } from '../session/types'

const SPEEDS = [0.75, 1, 1.25]

export function ListeningStage({ lesson, onDone }: StageProps) {
  const settings = useAppSettings()
  const items = lesson.listening.dictation
  const [idx, setIdx] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [input, setInput] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [diff, setDiff] = useState<DiffResult | null>(null)
  const [solved, setSolved] = useState<'right' | 'revealed' | null>(null)
  const [scores, setScores] = useState<number[]>([])

  const target = items[idx]
  const play = (rate = speed) => speak(target, { rate: settings.rate * rate, voiceURI: settings.voiceURI })

  const check = () => {
    const d = wordDiff(target, input)
    setDiff(d)
    const n = attempts + 1
    setAttempts(n)
    if (sameSentence(target, input)) {
      sfx.correct()
      setSolved('right')
      setScores((s) => [...s, n === 1 ? 1 : 0.6])
    } else if (n >= 3) {
      sfx.wrong()
      setSolved('revealed')
      setScores((s) => [...s, d.score / 200])
    } else {
      sfx.wrong()
    }
  }

  const next = () => {
    if (idx + 1 >= items.length) {
      const all = scores
      onDone({ accuracy: all.reduce((a, b) => a + b, 0) / all.length })
      return
    }
    setIdx(idx + 1)
    setInput('')
    setAttempts(0)
    setDiff(null)
    setSolved(null)
  }

  return (
    <Panel>
      <StageHeader icon="🎧" title="listen" subtitle="Ditado: ouça a frase e digite exatamente o que ouviu. Pode ouvir quantas vezes quiser." />
      <div className="mb-4 flex items-center gap-2">
        <span className="font-mono text-xs text-zinc-500">
          {idx + 1}/{items.length}
        </span>
        <div className="ml-auto flex gap-1">
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`rounded-md px-2 py-0.5 font-mono text-xs ${speed === s ? 'bg-violet-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <motion.button
          key={idx}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => play()}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-4xl shadow-xl shadow-violet-500/30"
          title="Tocar"
        >
          ▶
        </motion.button>
        <button onClick={() => play(0.6)} className="text-sm text-zinc-400 hover:text-zinc-200">
          🐢 bem devagar
        </button>

        <form
          className="flex w-full gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (!solved && input.trim()) check()
          }}
        >
          <input
            autoFocus
            value={input}
            disabled={!!solved}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Digite o que ouviu..."
            className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono"
          />
          {!solved && (
            <Button type="submit" disabled={!input.trim()}>
              Checar
            </Button>
          )}
        </form>

        {diff && !solved && <WordDiffView diff={diff} />}
        {solved && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-full rounded-lg bg-zinc-950 p-3 text-center">
            <p className={solved === 'right' ? 'text-emerald-400' : 'text-amber-400'}>{solved === 'right' ? 'Perfect! 🎯' : 'A frase era:'}</p>
            <p className="font-mono text-lg">{target}</p>
          </motion.div>
        )}
        {solved && <Button onClick={next}>{idx + 1 >= items.length ? 'Próximo estágio →' : 'Próxima frase →'}</Button>}
      </div>
    </Panel>
  )
}
