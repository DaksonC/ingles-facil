import type { Lesson } from '../../../content'
import { shuffle } from '../../lib/text'

export type QuizItem = { pt: string; options: string[]; answer: number }

/** 5 perguntas "qual é a frase em inglês?" usando as frases do dia; as erradas vêm das outras frases. */
export function buildQuiz(lesson: Lesson, n = 5, rand: () => number = Math.random): QuizItem[] {
  const pool = lesson.chunks
  return shuffle(pool, rand)
    .slice(0, n)
    .map((c) => {
      const wrong = shuffle(
        pool.filter((x) => x.en !== c.en),
        rand,
      ).slice(0, 2)
      const options = shuffle([c.en, ...wrong.map((w) => w.en)], rand)
      return { pt: c.pt, options, answer: options.indexOf(c.en) }
    })
}
