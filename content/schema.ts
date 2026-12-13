import { z } from 'zod'

/** Uma frase/"chunk" que vira cartão de revisão espaçada. */
export const Chunk = z.object({
  en: z.string().min(2),
  pt: z.string().min(2),
})

export const Question = z.object({
  q: z.string().min(2),
  options: z.array(z.string().min(1)).min(2).max(4),
  answer: z.number().int().min(0),
})

export const Lesson = z
  .object({
    id: z.string().regex(/^m\d{2}-w\d{2}-d\d$/),
    month: z.number().int().min(1).max(6),
    week: z.number().int().min(1).max(24),
    day: z.number().int().min(1).max(7),
    theme: z.string().min(2),
    title: z.string().min(2),
    pattern: z.object({
      name: z.string().min(2),
      /** explicação curta em português */
      explanation: z.string().min(10),
      examples: z.array(z.string()).min(2),
    }),
    chunks: z.array(Chunk).min(4).max(10),
    reading: z.object({
      title: z.string(),
      text: z.string().min(40),
      /** palavra (minúscula) -> tradução */
      glossary: z.record(z.string(), z.string()),
      questions: z.array(Question).min(2).max(5),
    }),
    listening: z.object({
      dictation: z.array(z.string().min(3)).min(3).max(6),
    }),
    builder: z.array(z.object({ pt: z.string(), en: z.string() })).min(4).max(8),
    writing: z.object({
      prompt: z.string(),
      promptPt: z.string(),
      mustUse: z.array(z.string()).min(1),
      minWords: z.number().int().min(5),
      example: z.string(),
    }),
    speaking: z.object({
      shadowing: z.array(z.string()).min(2).max(5),
      roleplay: z.array(z.object({ question: z.string(), sample: z.string() })).min(2).max(4),
    }),
  })
  .superRefine((l, ctx) => {
    l.reading.questions.forEach((q, i) => {
      if (q.answer >= q.options.length)
        ctx.addIssue({ code: 'custom', path: ['reading', 'questions', i, 'answer'], message: 'answer fora das opções' })
    })
  })

export type Lesson = z.infer<typeof Lesson>
export type Chunk = z.infer<typeof Chunk>
export type Question = z.infer<typeof Question>
