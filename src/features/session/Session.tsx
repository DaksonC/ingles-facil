import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import confetti from 'canvas-confetti'
import { useLiveQuery } from 'dexie-react-hooks'
import type { Lesson } from '../../../content'
import { db, type StageId } from '../../lib/db/db'
import { completeStage, startDay } from '../../lib/db/progress'
import { dayKey } from '../../lib/date'
import { sfx } from '../../lib/sounds'
import { stopSpeaking } from '../../lib/speech/tts'
import { Button } from '../../ui/Button'
import { Duck } from '../../ui/Duck'
import { Panel } from '../../ui/Panel'
import { XP, stageXp } from '../gamification/xp'
import { BuilderStage } from '../builder/BuilderStage'
import { ListeningStage } from '../listening/ListeningStage'
import { ReadingStage } from '../reading/ReadingStage'
import { RecapStage } from '../recap/RecapStage'
import { ReviewStage } from '../review/ReviewStage'
import { SpeakingStage } from '../speaking/SpeakingStage'
import { WritingStage } from '../writing/WritingStage'
import { Pipeline } from './Pipeline'
import { STAGES, type StageProps, type StageResult } from './types'

const COMPONENTS: Record<StageId, (p: StageProps) => React.ReactNode> = {
  review: ReviewStage,
  read: ReadingStage,
  listen: ListeningStage,
  build: BuilderStage,
  write: WritingStage,
  speak: SpeakingStage,
  deploy: RecapStage,
}

export function Session({ lesson, onExit }: { lesson: Lesson; onExit: () => void }) {
  const [ready, setReady] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const record = useLiveQuery(() => db.days.get(dayKey()), [])
  const minutes = useElapsedMinutes(record?.startedAt)

  useEffect(() => {
    startDay(lesson).then(() => setReady(true))
    return () => stopSpeaking()
  }, [lesson])

  useEffect(() => {
    if (record?.completed) fireConfetti()
  }, [record?.completed])

  if (!ready || !record) return <Panel>Preparando o ambiente...</Panel>

  const current = STAGES.find((s) => !record.stages.includes(s.id))
  const Stage = current ? COMPONENTS[current.id] : null

  const handleDone = async (r: StageResult) => {
    if (!current) return
    const xp = stageXp(r.accuracy) + (current.id === 'deploy' ? XP.deployBonus : 0)
    await completeStage(current.id, xp, r.extra, r.accuracy === undefined ? undefined : Math.round(r.accuracy * 100))
    stopSpeaking()
    if (current.id !== 'deploy') sfx.stage()
    setToast(`+${xp} XP · ${current.cmd} ✔`)
    setTimeout(() => setToast(null), 1800)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button onClick={onExit} className="text-sm text-zinc-400 hover:text-zinc-100">
          ← Voltar (o progresso fica salvo)
        </button>
        <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
          <span>⏱ {minutes} min</span>
          <span className="text-violet-300">+{record.xp} XP hoje</span>
        </div>
      </div>
      <div>
        <p className="font-mono text-xs text-zinc-500">
          Semana {lesson.week} · Dia {lesson.day} · {lesson.theme}
        </p>
        <h1 className="mb-3 text-2xl font-bold">{lesson.title}</h1>
        <Pipeline done={record.stages} current={current?.id} />
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-2 font-mono text-sm font-bold shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {Stage && current ? (
          <motion.div key={current.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <Stage lesson={lesson} onDone={handleDone} />
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Panel className="text-center">
              <div className="flex justify-center">
                <Duck mood="party" size={110} say="Deployed! See you tomorrow! 🎉" />
              </div>
              <h2 className="mt-4 text-3xl font-bold text-emerald-400">Deploy do dia concluído</h2>
              <p className="mt-2 text-zinc-300">
                +{record.xp} XP em {minutes} min. As frases de hoje entram na sua revisão espaçada.
              </p>
              <pre className="mx-auto mt-4 max-w-md rounded-lg bg-zinc-950 p-3 text-left font-mono text-xs text-emerald-300">
                {`$ git push origin day-${lesson.week}-${lesson.day}\n✔ ${record.stages.length}/7 stages passed\n✔ deployed to production`}
              </pre>
              <Button className="mt-5" onClick={onExit}>
                Voltar para o painel
              </Button>
            </Panel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function useElapsedMinutes(startedAt?: number): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(t)
  }, [])
  return startedAt ? Math.max(0, Math.round((now - startedAt) / 60000)) : 0
}

function fireConfetti() {
  const end = Date.now() + 1200
  const colors = ['#a371f7', '#3fb950', '#facc15']
  ;(function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors })
    confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
}
