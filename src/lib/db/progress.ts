import { useLiveQuery } from 'dexie-react-hooks'
import { lessons, type Lesson } from '../../../content'
import { dayKey } from '../date'
import { newCard, review, reviveCard, type Grade } from '../srs'
import { db, type DayRecord, type ReviewCard, type StageId } from './db'
import { setSoundsEnabled } from '../sounds'

export type Settings = { rate: number; voiceURI?: string; sounds: boolean }
export const DEFAULT_SETTINGS: Settings = { rate: 0.95, sounds: true }

export type PlacementResult = { date: string; score: number; total: number; level: string }

export async function getMeta<T>(key: string): Promise<T | undefined> {
  return (await db.meta.get(key))?.value as T | undefined
}
export async function setMeta(key: string, value: unknown) {
  await db.meta.put({ key, value })
}

export function useSettings(): Settings {
  const s = useLiveQuery(() => getMeta<Settings>('settings'), [])
  const merged = { ...DEFAULT_SETTINGS, ...(s ?? {}) }
  setSoundsEnabled(merged.sounds)
  return merged
}

export async function saveSettings(patch: Partial<Settings>) {
  const cur = (await getMeta<Settings>('settings')) ?? DEFAULT_SETTINGS
  await setMeta('settings', { ...cur, ...patch })
}

/** Qual lição estudar: a de hoje (se já começou) ou a próxima não concluída. */
export async function lessonForToday(): Promise<{ lesson: Lesson | undefined; index: number; record?: DayRecord }> {
  const record = await db.days.get(dayKey())
  if (record) {
    const index = lessons.findIndex((l) => l.id === record.lessonId)
    return { lesson: lessons[index], index, record }
  }
  const done = new Set((await db.days.filter((d) => d.completed).toArray()).map((d) => d.lessonId))
  const index = lessons.findIndex((l) => !done.has(l.id))
  return { lesson: index >= 0 ? lessons[index] : undefined, index }
}

export async function startDay(lesson: Lesson): Promise<DayRecord> {
  const date = dayKey()
  const existing = await db.days.get(date)
  if (existing) return existing
  const rec: DayRecord = { date, lessonId: lesson.id, xp: 0, stages: [], completed: false, startedAt: Date.now() }
  await db.days.put(rec)
  return rec
}

export async function completeStage(stage: StageId, xp: number, extra: Partial<DayRecord> = {}, score?: number) {
  const date = dayKey()
  await db.transaction('rw', db.days, db.meta, async () => {
    const rec = await db.days.get(date)
    if (!rec) return
    if (rec.stages.includes(stage)) return
    const stages = [...rec.stages, stage]
    const scores = score === undefined ? rec.scores : { ...rec.scores, [stage]: score }
    await db.days.put({
      ...rec,
      ...extra,
      stages,
      scores,
      xp: rec.xp + xp,
      completed: stage === 'deploy' ? true : rec.completed,
      completedAt: stage === 'deploy' ? Date.now() : rec.completedAt,
    })
    const total = ((await getMeta<number>('totalXp')) ?? 0) + xp
    await setMeta('totalXp', total)
  })
}

/** Garante que as frases da lição existam como cartões novos. */
export async function ensureLessonCards(lesson: Lesson) {
  const now = new Date()
  const ids = lesson.chunks.map((_, i) => `${lesson.id}#${i}`)
  const existing = new Set((await db.cards.bulkGet(ids)).filter(Boolean).map((c) => c!.id))
  const fresh: ReviewCard[] = lesson.chunks
    .map((c, i) => ({ id: ids[i], lessonId: lesson.id, en: c.en, pt: c.pt, card: newCard(now), dueAt: now.getTime() }))
    .filter((c) => !existing.has(c.id))
  if (fresh.length) await db.cards.bulkPut(fresh)
}

export async function dueCards(limit = 30): Promise<ReviewCard[]> {
  return db.cards.where('dueAt').belowOrEqual(Date.now()).limit(limit).toArray()
}

export async function gradeCard(id: string, grade: Grade) {
  const c = await db.cards.get(id)
  if (!c) return
  const next = review(reviveCard(c.card), grade)
  await db.cards.put({ ...c, card: next, dueAt: new Date(next.due).getTime() })
}

export function useDays(): DayRecord[] | undefined {
  return useLiveQuery(() => db.days.toArray(), [])
}

export function useTotalXp(): number {
  return useLiveQuery(() => getMeta<number>('totalXp'), []) ?? 0
}

/* ---------- Backup ---------- */

export type Backup = { app: 'ingles-facil'; version: 1; exportedAt: string; cards: ReviewCard[]; days: DayRecord[]; meta: { key: string; value: unknown }[] }

export async function exportBackup(): Promise<Backup> {
  return {
    app: 'ingles-facil',
    version: 1,
    exportedAt: new Date().toISOString(),
    cards: await db.cards.toArray(),
    days: await db.days.toArray(),
    meta: await db.meta.toArray(),
  }
}

export async function importBackup(data: unknown) {
  const b = data as Backup
  if (!b || b.app !== 'ingles-facil' || !Array.isArray(b.cards) || !Array.isArray(b.days)) {
    throw new Error('Arquivo de backup inválido.')
  }
  await db.transaction('rw', db.cards, db.days, db.meta, async () => {
    await Promise.all([db.cards.clear(), db.days.clear(), db.meta.clear()])
    await db.cards.bulkPut(b.cards.map((c) => ({ ...c, card: reviveCard(c.card) })))
    await db.days.bulkPut(b.days)
    await db.meta.bulkPut(b.meta ?? [])
  })
}
