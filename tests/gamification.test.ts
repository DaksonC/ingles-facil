import { describe, expect, it } from 'vitest'
import { heatmap, levelFor, stageXp, streak, XP } from '../src/features/gamification/xp'

describe('xp e níveis', () => {
  it('stageXp soma bônus de precisão', () => {
    expect(stageXp(1)).toBe(XP.stageBase + XP.accuracyBonus)
    expect(stageXp(0)).toBe(XP.stageBase)
    expect(stageXp(undefined)).toBe(XP.stageBase + XP.accuracyBonus)
  })
  it('levelFor', () => {
    expect(levelFor(0).level.name).toBe('Intern')
    expect(levelFor(6000).level.name).toBe('Junior')
    expect(levelFor(3000).progress).toBeCloseTo(0.5)
    expect(levelFor(99999).next).toBeUndefined()
  })
})

describe('streak', () => {
  const today = new Date(2026, 11, 13)
  it('conta dias seguidos até hoje', () => {
    expect(streak(['2026-12-11', '2026-12-12', '2026-12-13'], today)).toBe(3)
  })
  it('não zera se hoje ainda não foi feito', () => {
    expect(streak(['2026-12-11', '2026-12-12'], today)).toBe(2)
  })
  it('quebra com um buraco', () => {
    expect(streak(['2026-12-10', '2026-12-13'], today)).toBe(1)
    expect(streak(['2026-12-10'], today)).toBe(0)
  })
})

describe('heatmap', () => {
  it('gera semanas de 7 dias com o dia de hoje', () => {
    const today = new Date(2026, 11, 13)
    const cols = heatmap(new Map([['2026-12-13', 200]]), 4, today)
    expect(cols).toHaveLength(4)
    expect(cols.every((c) => c.length === 7)).toBe(true)
    const flat = cols.flat()
    expect(flat.find((c) => c.date === '2026-12-13')?.xp).toBe(200)
  })
})
