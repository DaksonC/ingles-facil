import { useMemo } from 'react'
import { motion } from 'motion/react'
import { useLiveQuery } from 'dexie-react-hooks'
import { lessons } from '../../../content'
import { getMeta, lessonForToday, useDays, useTotalXp, type PlacementResult } from '../../lib/db/progress'
import { Button } from '../../ui/Button'
import { Duck } from '../../ui/Duck'
import { Panel } from '../../ui/Panel'
import { Heatmap } from '../gamification/Heatmap'
import { heatmap, levelFor, streak } from '../gamification/xp'
import { STAGES } from '../session/types'

export function Home({ onStart, onPlacement, onSettings }: { onStart: () => void; onPlacement: () => void; onSettings: () => void }) {
  const days = useDays()
  const totalXp = useTotalXp()
  const today = useLiveQuery(() => lessonForToday(), [days?.length, days?.find((d) => d.completed)?.date])
  const placement = useLiveQuery(() => getMeta<PlacementResult>('placement'), [])

  const { level, next, progress } = levelFor(totalXp)
  const completed = (days ?? []).filter((d) => d.completed)
  const currentStreak = streak(completed.map((d) => d.date))
  const cols = useMemo(() => heatmap(new Map((days ?? []).map((d) => [d.date, d.xp]))), [days])

  const lesson = today?.lesson
  const record = today?.record
  const doneToday = record?.completed
  const inProgress = record && !record.completed

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <Duck
          mood={doneToday ? 'happy' : 'idle'}
          say={doneToday ? 'Great job today! Come back tomorrow.' : inProgress ? "Let's finish today's deploy!" : "Hi! Ready for today's deploy?"}
        />
        <button onClick={onSettings} className="rounded-lg p-2 text-xl hover:bg-zinc-800" title="Configurações">
          ⚙️
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Streak" value={`🔥 ${currentStreak}`} hint={currentStreak === 1 ? 'dia seguido' : 'dias seguidos'} />
        <Stat label="XP total" value={`⚡ ${totalXp.toLocaleString('pt-BR')}`} hint={`${completed.length} dia(s) concluído(s)`} />
        <Panel className="!p-4">
          <p className="text-xs uppercase text-zinc-500">Nível</p>
          <p className="text-2xl font-bold">
            {level.emoji} {level.name}
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800">
            <motion.div className="h-full bg-gradient-to-r from-violet-500 to-emerald-400" initial={{ width: 0 }} animate={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          {next && <p className="mt-1 text-xs text-zinc-500">{(next.minXp - totalXp).toLocaleString('pt-BR')} XP para {next.name}</p>}
        </Panel>
      </div>

      <Panel>
        {lesson ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-zinc-500">
                Dia {today!.index + 1} de {lessons.length} disponíveis · Semana {lesson.week} · {lesson.theme}
              </p>
              <h2 className="text-2xl font-bold">{lesson.title}</h2>
              <p className="text-sm text-zinc-400">Padrão: {lesson.pattern.name}</p>
              <p className="mt-2 font-mono text-xs text-zinc-500">
                {STAGES.map((s) => `${s.icon} ${s.minutes}m`).join('  ·  ')} ≈ {STAGES.reduce((a, s) => a + s.minutes, 0)} min
              </p>
            </div>
            {doneToday ? (
              <div className="text-center">
                <p className="text-lg font-semibold text-emerald-400">✔ Deploy de hoje concluído</p>
                <p className="text-sm text-zinc-400">Volte amanhã para a próxima lição.</p>
              </div>
            ) : (
              <Button className="px-6 py-3 text-lg" onClick={onStart}>
                {inProgress ? '▶ Continuar o deploy' : "🚀 Start today's deploy"}
              </Button>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold">🎉 Você concluiu todo o conteúdo disponível!</h2>
            <p className="text-zinc-400">Novas semanas de conteúdo chegam nas próximas versões.</p>
          </div>
        )}
      </Panel>

      <Panel>
        <p className="mb-3 text-sm text-zinc-400">Contribuições de inglês nas últimas 20 semanas</p>
        <Heatmap cols={cols} />
      </Panel>

      <Panel className="flex items-center justify-between gap-3">
        {placement ? (
          <p className="text-sm text-zinc-300">
            Teste de nivelamento: <b>{placement.level}</b> ({placement.score}/{placement.total}) em {placement.date}
          </p>
        ) : (
          <p className="text-sm text-zinc-300">Faça o teste de nivelamento (2 min) para registrar o seu ponto de partida.</p>
        )}
        <Button variant="ghost" onClick={onPlacement}>
          {placement ? 'Refazer teste' : 'Fazer teste'}
        </Button>
      </Panel>
    </div>
  )
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <Panel className="!p-4">
      <p className="text-xs uppercase text-zinc-500">{label}</p>
      <motion.p key={value} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="text-2xl font-bold">
        {value}
      </motion.p>
      <p className="text-xs text-zinc-500">{hint}</p>
    </Panel>
  )
}
