import { z } from 'zod'
import { Lesson } from './schema'
import w01 from './m01/w01.json'
import w02 from './m01/w02.json'

/** Ordem de estudo. Para adicionar uma semana: importe o JSON e coloque aqui. */
const raw: unknown[] = [...w01, ...w02]

export const lessons: Lesson[] = z.array(Lesson).parse(raw)

export function lessonAt(index: number): Lesson | undefined {
  return lessons[index]
}

export type { Lesson } from './schema'
