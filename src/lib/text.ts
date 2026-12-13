const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am',
  "you're": 'you are',
  "he's": 'he is',
  "she's": 'she is',
  "it's": 'it is',
  "we're": 'we are',
  "they're": 'they are',
  "isn't": 'is not',
  "aren't": 'are not',
  "don't": 'do not',
  "doesn't": 'does not',
  "didn't": 'did not',
  "can't": 'cannot',
  "won't": 'will not',
  "what's": 'what is',
  "that's": 'that is',
  "there's": 'there is',
  "let's": 'let us',
  "i've": 'i have',
  "i'll": 'i will',
  "we'll": 'we will',
}

/** Minúsculas, apóstrofo padronizado, sem pontuação, espaços únicos. */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Tokens normalizados, com contrações expandidas ("I'm" e "I am" ficam iguais). */
export function tokens(s: string): string[] {
  const n = normalize(s)
  if (!n) return []
  return n
    .split(' ')
    .flatMap((w) => (CONTRACTIONS[w] ?? w).split(' '))
    .map((w) => w.replace(/^'+|'+$/g, ''))
    .filter(Boolean)
}

export function sameSentence(a: string, b: string): boolean {
  return tokens(a).join(' ') === tokens(b).join(' ')
}

export type DiffWord = { word: string; ok: boolean }
export type DiffResult = { words: DiffWord[]; score: number; extra: number }

/**
 * Compara o que a pessoa disse/escreveu com a frase-alvo usando LCS por palavra.
 * Retorna cada palavra-alvo marcada como acertada ou não e uma nota de 0 a 100.
 */
export function wordDiff(target: string, said: string): DiffResult {
  const t = tokens(target)
  const s = tokens(said)
  const dp: number[][] = Array.from({ length: t.length + 1 }, () => new Array<number>(s.length + 1).fill(0))
  for (let i = t.length - 1; i >= 0; i--)
    for (let j = s.length - 1; j >= 0; j--)
      dp[i][j] = t[i] === s[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const words: DiffWord[] = []
  let i = 0
  let j = 0
  while (i < t.length) {
    if (j < s.length && t[i] === s[j]) {
      words.push({ word: t[i], ok: true })
      i++
      j++
    } else if (j < s.length && dp[i][j + 1] >= dp[i + 1][j]) {
      j++
    } else {
      words.push({ word: t[i], ok: false })
      i++
    }
  }
  const matched = dp[0][0]
  const extra = s.length - matched
  const score = t.length === 0 ? 0 : Math.round((matched / (t.length + extra * 0.5)) * 100)
  return { words, score: Math.max(0, Math.min(100, score)), extra }
}

/** Blocos do Sentence Builder: palavras da frase original, com a pontuação final grudada. */
export function sentenceBlocks(en: string): string[] {
  return en.split(/\s+/).filter(Boolean)
}

export function shuffle<T>(arr: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(rand() * (i + 1))
    ;[a[i], a[k]] = [a[k], a[i]]
  }
  return a
}

/** Embaralha garantindo que a ordem não fique igual à original (quando possível). */
export function shuffleNotSame<T>(arr: readonly T[], rand: () => number = Math.random): T[] {
  if (arr.length < 2) return [...arr]
  for (let tries = 0; tries < 10; tries++) {
    const s = shuffle(arr, rand)
    if (s.some((x, i) => x !== arr[i])) return s
  }
  return [...arr].reverse()
}

export function countWords(s: string): number {
  return tokens(s).length
}

export function includesPhrase(text: string, phrase: string): boolean {
  if (/^[^\w\s]+$/.test(phrase)) return text.includes(phrase)
  const t = ` ${normalize(text)} `
  return t.includes(` ${normalize(phrase)} `)
}
