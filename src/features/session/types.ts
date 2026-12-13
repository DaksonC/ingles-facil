import type { Lesson } from '../../../content'
import type { DayRecord, StageId } from '../../lib/db/db'

export type StageResult = { accuracy?: number; extra?: Partial<DayRecord> }
export type StageProps = { lesson: Lesson; onDone: (r: StageResult) => void }

export type StageInfo = { id: StageId; cmd: string; icon: string; label: string; minutes: number; skill: string }

export const STAGES: StageInfo[] = [
  { id: 'review', cmd: 'git pull', icon: '🔁', label: 'Revisão', minutes: 7, skill: 'Memória' },
  { id: 'read', cmd: 'read', icon: '📖', label: 'Leitura', minutes: 8, skill: 'Leitura' },
  { id: 'listen', cmd: 'listen', icon: '🎧', label: 'Escuta', minutes: 8, skill: 'Escuta' },
  { id: 'build', cmd: 'build', icon: '🧱', label: 'Sentence Builder', minutes: 10, skill: 'Gramática ativa' },
  { id: 'write', cmd: 'write', icon: '⌨️', label: 'Escrita', minutes: 10, skill: 'Escrita' },
  { id: 'speak', cmd: 'speak', icon: '🎙️', label: 'Fala', minutes: 12, skill: 'Fala e pronúncia' },
  { id: 'deploy', cmd: 'deploy', icon: '🚀', label: 'Recap e deploy', minutes: 5, skill: 'Tudo' },
]
