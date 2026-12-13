import { addDays, dayKey } from '../../lib/date'

export const XP = {
  stageBase: 20,
  /** bônus por precisão: até +10 por estágio */
  accuracyBonus: 10,
  deployBonus: 50,
} as const

export function stageXp(accuracy: number | undefined): number {
  const acc = accuracy === undefined ? 1 : Math.max(0, Math.min(1, accuracy))
  return XP.stageBase + Math.round(XP.accuracyBonus * acc)
}

export type Level = { name: string; emoji: string; minXp: number }

/** Cerca de 1 nível por mês de estudo (~225 XP por dia). */
export const LEVELS: Level[] = [
  { name: 'Intern', emoji: '🐣', minXp: 0 },
  { name: 'Junior', emoji: '🌱', minXp: 6000 },
  { name: 'Mid-level', emoji: '🛠️', minXp: 13000 },
  { name: 'Senior', emoji: '🚀', minXp: 20000 },
  { name: 'Staff', emoji: '🧠', minXp: 27000 },
  { name: 'Principal', emoji: '👑', minXp: 34000 },
]

export function levelFor(xp: number): { level: Level; next?: Level; progress: number } {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].minXp) idx = i
  const level = LEVELS[idx]
  const next = LEVELS[idx + 1]
  const progress = next ? (xp - level.minXp) / (next.minXp - level.minXp) : 1
  return { level, next, progress }
}

/** Dias seguidos com sessão concluída, terminando hoje (ou ontem, se hoje ainda não foi feito). */
export function streak(completedDays: Iterable<string>, today: Date = new Date()): number {
  const set = new Set(completedDays)
  let cursor = today
  if (!set.has(dayKey(cursor))) cursor = addDays(cursor, -1)
  let n = 0
  while (set.has(dayKey(cursor))) {
    n++
    cursor = addDays(cursor, -1)
  }
  return n
}

export type HeatCell = { date: string; xp: number; inFuture: boolean }

/** Grade estilo GitHub: colunas = semanas (domingo a sábado), terminando na semana atual. */
export function heatmap(xpByDay: Map<string, number>, weeks = 20, today: Date = new Date()): HeatCell[][] {
  const end = addDays(today, 6 - today.getDay())
  const start = addDays(end, -(weeks * 7 - 1))
  const todayKey = dayKey(today)
  const cols: HeatCell[][] = []
  for (let w = 0; w < weeks; w++) {
    const col: HeatCell[] = []
    for (let d = 0; d < 7; d++) {
      const date = dayKey(addDays(start, w * 7 + d))
      col.push({ date, xp: xpByDay.get(date) ?? 0, inFuture: date > todayKey })
    }
    cols.push(col)
  }
  return cols
}
