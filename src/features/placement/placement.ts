import data from '../../../content/placement.json'

export type PlacementQuestion = { level: 'A1' | 'A2' | 'B1'; q: string; options: string[]; answer: number }
export const placementQuestions = data as PlacementQuestion[]

/** Nível estimado: o mais alto em que a pessoa acertou pelo menos 3 de 4. */
export function estimateLevel(answers: (number | null)[], questions: PlacementQuestion[] = placementQuestions): string {
  const byLevel = new Map<string, { right: number; total: number }>()
  questions.forEach((q, i) => {
    const s = byLevel.get(q.level) ?? { right: 0, total: 0 }
    s.total++
    if (answers[i] === q.answer) s.right++
    byLevel.set(q.level, s)
  })
  let level = 'Pré-A1'
  for (const l of ['A1', 'A2', 'B1']) {
    const s = byLevel.get(l)
    if (s && s.right / s.total >= 0.75) level = l
    else break
  }
  return level
}
