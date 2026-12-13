import { describe, expect, it } from 'vitest'
import { lessons } from '../content'
import { buildQuiz } from '../src/features/recap/quiz'
import { segmentText } from '../src/features/reading/segment'
import { estimateLevel, placementQuestions } from '../src/features/placement/placement'
import { includesPhrase, countWords } from '../src/lib/text'

describe('conteúdo', () => {
  it('tem 14 lições válidas, em ordem e com ids únicos', () => {
    expect(lessons).toHaveLength(14)
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length)
    lessons.forEach((l, i) => {
      expect(l.week).toBe(Math.floor(i / 7) + 1)
      expect(l.day).toBe((i % 7) + 1)
      expect(l.id).toBe(`m01-w${String(l.week).padStart(2, '0')}-d${l.day}`)
    })
  })

  it.each(lessons.map((l) => [l.id, l] as const))('%s: exemplo de escrita cumpre os próprios requisitos', (_, l) => {
    expect(countWords(l.writing.example)).toBeGreaterThanOrEqual(l.writing.minWords)
    for (const p of l.writing.mustUse) expect(includesPhrase(l.writing.example, p)).toBe(true)
  })

  it.each(lessons.map((l) => [l.id, l] as const))('%s: glossário aparece no texto', (_, l) => {
    const segs = segmentText(l.reading.text, l.reading.glossary)
    const found = new Set(segs.filter((s) => s.meaning).map((s) => s.text.toLowerCase()))
    for (const k of Object.keys(l.reading.glossary)) expect(found, k).toContain(k)
  })

  it('quiz do recap tem a resposta certa entre as opções', () => {
    for (const l of lessons) {
      for (const q of buildQuiz(l)) {
        expect(q.options).toHaveLength(3)
        expect(q.answer).toBeGreaterThanOrEqual(0)
        expect(new Set(q.options).size).toBe(3)
      }
    }
  })
})

describe('nivelamento', () => {
  it('estima o nível', () => {
    const all = placementQuestions.map((q) => q.answer)
    expect(estimateLevel(all)).toBe('B1')
    expect(estimateLevel(placementQuestions.map(() => null))).toBe('Pré-A1')
    const a1only = placementQuestions.map((q) => (q.level === 'A1' ? q.answer : null))
    expect(estimateLevel(a1only)).toBe('A1')
  })
})
