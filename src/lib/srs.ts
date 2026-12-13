import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs'

const scheduler = fsrs({ enable_fuzz: true, request_retention: 0.9 })

export { Rating }
export type { Card, Grade }

export function newCard(now: Date = new Date()): Card {
  return createEmptyCard(now)
}

export function review(card: Card, grade: Grade, now: Date = new Date()): Card {
  return scheduler.next(card, now, grade).card
}

export function isDue(card: Card, now: Date = new Date()): boolean {
  return new Date(card.due).getTime() <= now.getTime()
}

/** Converte datas que voltaram como string (ex.: backup em JSON) para Date. */
export function reviveCard(c: Card): Card {
  return {
    ...c,
    due: new Date(c.due),
    last_review: c.last_review ? new Date(c.last_review) : undefined,
  }
}
