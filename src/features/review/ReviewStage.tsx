import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { dueCards, ensureLessonCards, gradeCard } from '../../lib/db/progress'
import type { ReviewCard } from '../../lib/db/db'
import { Rating, type Grade } from '../../lib/srs'
import { speak } from '../../lib/speech/tts'
import { wordDiff, type DiffResult } from '../../lib/text'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { MicButton } from '../../ui/MicButton'
import { Panel, StageHeader } from '../../ui/Panel'
import { SpeakButton } from '../../ui/SpeakButton'
import { WordDiffView } from '../../ui/WordDiffView'
import { useAppSettings } from '../../ui/settings-context'
import type { StageProps } from '../session/types'

const GRADES: { grade: Grade; label: string; hint: string; variant: 'danger' | 'ghost' | 'ok' }[] = [
  { grade: Rating.Again, label: 'Errei', hint: 'volta hoje', variant: 'danger' },
  { grade: Rating.Hard, label: 'Difícil', hint: '', variant: 'ghost' },
  { grade: Rating.Good, label: 'Bom', hint: '', variant: 'ok' },
  { grade: Rating.Easy, label: 'Fácil', hint: '', variant: 'ghost' },
]

export function ReviewStage({ lesson, onDone }: StageProps) {
  const settings = useAppSettings()
  const [queue, setQueue] = useState<ReviewCard[] | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [diff, setDiff] = useState<DiffResult | null>(null)
  const [stats, setStats] = useState({ total: 0, good: 0 })
  const [requeued, setRequeued] = useState<Set<string>>(new Set())

  useEffect(() => {
    ensureLessonCards(lesson).then(() => dueCards(30)).then((cards) => {
      // cartões antigos primeiro, frases novas de hoje no fim
      const old = cards.filter((c) => c.lessonId !== lesson.id)
      const fresh = cards.filter((c) => c.lessonId === lesson.id)
      setQueue([...old, ...fresh])
    })
  }, [lesson])

  const current = queue?.[0]

  useEffect(() => {
    if (current) speak(current.en, { rate: settings.rate, voiceURI: settings.voiceURI })
  }, [current?.id])

  useEffect(() => {
    if (queue && queue.length === 0) {
      onDone({ accuracy: stats.total ? stats.good / stats.total : 1 })
    }
  }, [queue])

  if (!queue) return <Panel>Carregando cartões...</Panel>
  if (!current) return <Panel>Revisão concluída!</Panel>

  const grade = async (g: Grade) => {
    await gradeCard(current.id, g)
    const isAgain = g === Rating.Again
    isAgain ? sfx.wrong() : sfx.correct()
    setStats((s) => ({ total: s.total + 1, good: s.good + (isAgain ? 0 : 1) }))
    setRevealed(false)
    setDiff(null)
    setQueue((q) => {
      const rest = q!.slice(1)
      if (isAgain && !requeued.has(current.id)) {
        setRequeued((r) => new Set(r).add(current.id))
        return [...rest, current]
      }
      return rest
    })
  }

  return (
    <Panel>
      <StageHeader icon="🔁" title="git pull" subtitle="Revisão espaçada: ouça, entenda e diga a frase em voz alta. Depois avalie como foi." />
      <p className="mb-3 font-mono text-xs text-zinc-500">{queue.length} cartão(ões) restante(s)</p>
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id + queue.length}
          initial={{ rotateY: -90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ x: 80, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl border border-violet-500/30 bg-zinc-950 p-6 text-center"
        >
          <div className="mb-2 flex items-center justify-center gap-3">
            <p className="text-2xl font-semibold">{current.en}</p>
            <SpeakButton text={current.en} />
            <SpeakButton text={current.en} rate={0.7} label="🐢" />
          </div>
          <AnimatePresence>
            {revealed && (
              <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-lg text-zinc-400">
                {current.pt}
              </motion.p>
            )}
          </AnimatePresence>
          <div className="mt-5 flex flex-col items-center gap-3">
            <MicButton onResult={(t) => setDiff(wordDiff(current.en, t))} />
            {diff && <WordDiffView diff={diff} />}
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {!revealed ? (
          <Button variant="ghost" onClick={() => setRevealed(true)}>
            Mostrar tradução
          </Button>
        ) : (
          GRADES.map((g) => (
            <Button key={g.grade} variant={g.variant} onClick={() => grade(g.grade)}>
              {g.label}
            </Button>
          ))
        )}
      </div>
    </Panel>
  )
}
