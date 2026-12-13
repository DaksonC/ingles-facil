import { describe, expect, it } from 'vitest'
import { isDue, newCard, Rating, review, reviveCard } from '../src/lib/srs'

describe('srs (FSRS)', () => {
  const now = new Date(2026, 11, 13, 9)
  it('cartão novo está pendente', () => {
    expect(isDue(newCard(now), now)).toBe(true)
  })
  it('"Fácil" agenda mais longe que "Errei"', () => {
    const c = newCard(now)
    const again = review(c, Rating.Again, now)
    const easy = review(c, Rating.Easy, now)
    expect(new Date(easy.due).getTime()).toBeGreaterThan(new Date(again.due).getTime())
    expect(isDue(easy, now)).toBe(false)
  })
  it('reviveCard converte datas vindas de JSON', () => {
    const c = JSON.parse(JSON.stringify(review(newCard(now), Rating.Good, now)))
    expect(reviveCard(c).due).toBeInstanceOf(Date)
  })
})
