import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { speak } from '../../lib/speech/tts'
import { sameSentence, sentenceBlocks, shuffleNotSame, wordDiff, type DiffResult } from '../../lib/text'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { Duck, type DuckMood } from '../../ui/Duck'
import { Panel, StageHeader } from '../../ui/Panel'
import { SpeakButton } from '../../ui/SpeakButton'
import { WordDiffView } from '../../ui/WordDiffView'
import { useAppSettings } from '../../ui/settings-context'
import type { StageProps } from '../session/types'

type Block = { id: number; text: string }

export function BuilderStage({ lesson, onDone }: StageProps) {
  const settings = useAppSettings()
  const items = lesson.builder
  const blocksCount = Math.ceil(items.length / 2)
  const [showPattern, setShowPattern] = useState(true)
  const [idx, setIdx] = useState(0)
  const [results, setResults] = useState<number[]>([])

  const item = items[idx]
  const mode: 'blocks' | 'type' = idx < blocksCount ? 'blocks' : 'type'

  const finishItem = (score: number) => {
    speak(item.en, { rate: settings.rate, voiceURI: settings.voiceURI })
    setResults((r) => [...r, score])
  }
  const next = () => {
    if (idx + 1 >= items.length) {
      onDone({ accuracy: results.reduce((a, b) => a + b, 0) / results.length })
    } else setIdx(idx + 1)
  }

  if (showPattern) {
    return (
      <Panel>
        <StageHeader icon="🧱" title="build" subtitle="O padrão de hoje. Leia, ouça os exemplos e depois monte as frases." />
        <div className="rounded-xl border border-violet-500/40 bg-violet-500/5 p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-violet-300">Padrão do dia</p>
          <h3 className="mb-2 text-2xl font-bold">{lesson.pattern.name}</h3>
          <p className="mb-4 text-zinc-300">{lesson.pattern.explanation}</p>
          <ul className="space-y-2">
            {lesson.pattern.examples.map((ex) => (
              <li key={ex} className="flex items-center gap-2">
                <SpeakButton text={ex} />
                <span className="font-mono">{ex}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5 flex justify-end">
          <Button onClick={() => setShowPattern(false)}>Bora montar frases →</Button>
        </div>
      </Panel>
    )
  }

  return (
    <Panel>
      <StageHeader
        icon="🧱"
        title="build"
        subtitle={mode === 'blocks' ? 'Toque nos blocos na ordem certa para montar a frase em inglês.' : 'Agora sem blocos: digite a frase em inglês.'}
      />
      <p className="mb-2 font-mono text-xs text-zinc-500">
        {idx + 1}/{items.length} · padrão: {lesson.pattern.name}
      </p>
      <div className="mb-4 rounded-xl bg-zinc-950 p-4">
        <p className="text-xs uppercase text-zinc-500">Traduza</p>
        <p className="text-xl">🇧🇷 {item.pt}</p>
      </div>
      {mode === 'blocks' ? (
        <BlocksExercise key={idx} answer={item.en} onSolved={finishItem} onNext={next} last={idx + 1 >= items.length} />
      ) : (
        <TypeExercise key={idx} answer={item.en} onSolved={finishItem} onNext={next} last={idx + 1 >= items.length} />
      )}
    </Panel>
  )
}

type ExProps = { answer: string; onSolved: (score: number) => void; onNext: () => void; last: boolean }

function BlocksExercise({ answer, onSolved, onNext, last }: ExProps) {
  const original = useMemo(() => sentenceBlocks(answer).map((text, id) => ({ id, text })), [answer])
  const [pool, setPool] = useState<Block[]>(() => shuffleNotSame(original))
  const [line, setLine] = useState<Block[]>([])
  const [wrong, setWrong] = useState(0)
  const [state, setState] = useState<'playing' | 'shake' | 'done' | 'revealed'>('playing')
  const mood: DuckMood = state === 'done' ? 'happy' : state === 'shake' ? 'sad' : 'thinking'

  const check = () => {
    const built = line.map((b) => b.text).join(' ')
    if (sameSentence(built, answer)) {
      sfx.correct()
      setState('done')
      onSolved(wrong === 0 ? 1 : 0.6)
    } else {
      sfx.wrong()
      const w = wrong + 1
      setWrong(w)
      if (w >= 3) {
        setState('revealed')
        setLine(original)
        setPool([])
        onSolved(0.2)
      } else {
        setState('shake')
        setTimeout(() => setState('playing'), 450)
      }
    }
  }

  const finished = state === 'done' || state === 'revealed'

  return (
    <LayoutGroup>
      <motion.div
        animate={state === 'shake' ? { x: [0, -10, 10, -6, 6, 0] } : {}}
        className={`flex min-h-16 flex-wrap items-center gap-2 rounded-xl border-2 border-dashed p-3 ${
          state === 'done' ? 'border-emerald-500 bg-emerald-500/10' : state === 'revealed' ? 'border-amber-500' : 'border-zinc-700'
        }`}
      >
        {line.length === 0 && <span className="text-sm text-zinc-600">Sua frase aparece aqui</span>}
        {line.map((b) => (
          <motion.button
            layout
            layoutId={`b-${b.id}`}
            key={b.id}
            disabled={finished}
            onClick={() => {
              sfx.click()
              setLine((l) => l.filter((x) => x.id !== b.id))
              setPool((p) => [...p, b])
            }}
            className="rounded-lg border border-violet-400/50 bg-violet-500/20 px-3 py-1.5 font-mono"
          >
            {b.text}
          </motion.button>
        ))}
      </motion.div>
      <div className="mt-4 flex min-h-12 flex-wrap gap-2">
        {pool.map((b) => (
          <motion.button
            layout
            layoutId={`b-${b.id}`}
            key={b.id}
            whileHover={{ y: -3 }}
            data-pool-block
            onClick={() => {
              sfx.click()
              setPool((p) => p.filter((x) => x.id !== b.id))
              setLine((l) => [...l, b])
            }}
            className="rounded-lg border border-zinc-600 bg-zinc-800 px-3 py-1.5 font-mono shadow-[0_3px_0_0_rgba(0,0,0,.5)]"
          >
            {b.text}
          </motion.button>
        ))}
      </div>
      <div className="mt-4 flex items-end justify-between">
        <Duck mood={mood} size={56} say={state === 'done' ? 'Nice! 🎉' : state === 'revealed' ? "Let's learn this one." : undefined} />
        {!finished ? (
          <Button onClick={check} disabled={pool.length > 0}>
            Checar
          </Button>
        ) : (
          <Button onClick={onNext}>{last ? 'Próximo estágio →' : 'Próxima →'}</Button>
        )}
      </div>
    </LayoutGroup>
  )
}

function TypeExercise({ answer, onSolved, onNext, last }: ExProps) {
  const [input, setInput] = useState('')
  const [tries, setTries] = useState(0)
  const [diff, setDiff] = useState<DiffResult | null>(null)
  const [state, setState] = useState<'playing' | 'done' | 'revealed'>('playing')

  const check = () => {
    const t = tries + 1
    setTries(t)
    if (sameSentence(input, answer)) {
      sfx.correct()
      setState('done')
      onSolved(t === 1 ? 1 : 0.6)
    } else {
      sfx.wrong()
      setDiff(wordDiff(answer, input))
      if (t >= 3) {
        setState('revealed')
        onSolved(0.2)
      }
    }
  }

  return (
    <div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (state === 'playing' && input.trim()) check()
        }}
      >
        <input
          autoFocus
          value={input}
          disabled={state !== 'playing'}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escreva em inglês..."
          className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono"
        />
        {state === 'playing' && (
          <Button type="submit" disabled={!input.trim()}>
            Checar
          </Button>
        )}
      </form>
      <AnimatePresence>
        {diff && state === 'playing' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3">
            <p className="mb-1 text-sm text-zinc-400">Quase! Palavras da resposta que faltaram estão riscadas. Tentativa {tries}/3.</p>
            <WordDiffView diff={diff} />
          </motion.div>
        )}
      </AnimatePresence>
      {state !== 'playing' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-center justify-between">
          <p>
            <span className={state === 'done' ? 'text-emerald-400' : 'text-amber-400'}>{state === 'done' ? '✔ ' : 'Resposta: '}</span>
            <span className="font-mono">{answer}</span>
          </p>
          <Button onClick={onNext}>{last ? 'Próximo estágio →' : 'Próxima →'}</Button>
        </motion.div>
      )}
    </div>
  )
}
