import Dexie, { type EntityTable } from 'dexie'
import type { Card } from '../srs'

/** Cartão de revisão espaçada: uma frase do currículo. */
export type ReviewCard = {
  id: string // `${lessonId}#${index}`
  lessonId: string
  en: string
  pt: string
  card: Card
  dueAt: number
}

export type StageId = 'review' | 'read' | 'listen' | 'build' | 'write' | 'speak' | 'deploy'

/** Um dia de estudo. */
export type DayRecord = {
  date: string // YYYY-MM-DD
  lessonId: string
  xp: number
  stages: StageId[]
  completed: boolean
  startedAt: number
  completedAt?: number
  writing?: string
  diary?: string
  scores?: Partial<Record<StageId, number>>
}

export type MetaRow = { key: string; value: unknown }

export class AppDB extends Dexie {
  cards!: EntityTable<ReviewCard, 'id'>
  days!: EntityTable<DayRecord, 'date'>
  meta!: EntityTable<MetaRow, 'key'>

  constructor() {
    super('ingles-facil')
    this.version(1).stores({
      cards: 'id, lessonId, dueAt',
      days: 'date, lessonId, completed',
      meta: 'key',
    })
  }
}

export const db = new AppDB()
