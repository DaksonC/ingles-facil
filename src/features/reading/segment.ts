export type Segment = { text: string; word: boolean; meaning?: string }

/**
 * Quebra o texto em palavras clicáveis e separadores. Expressões do glossário com
 * mais de uma palavra ("time zone", "right now") viram um único segmento.
 */
export function segmentText(text: string, glossary: Record<string, string>): Segment[] {
  const parts = text.match(/[A-Za-z0-9'’-]+|[^A-Za-z0-9'’-]+/g) ?? []
  const keys = Object.keys(glossary)
  const maxWords = Math.max(1, ...keys.map((k) => k.split(' ').length))
  const out: Segment[] = []
  let i = 0
  while (i < parts.length) {
    const p = parts[i]
    if (!/[A-Za-z0-9]/.test(p)) {
      out.push({ text: p, word: false })
      i++
      continue
    }
    let matched = false
    for (let n = maxWords; n >= 2 && !matched; n--) {
      // n palavras = 2n-1 partes (palavra, espaço, palavra...)
      const slice = parts.slice(i, i + 2 * n - 1)
      if (slice.length < 2 * n - 1) continue
      if (!slice.every((s, k) => (k % 2 === 1 ? s === ' ' : /[A-Za-z]/.test(s)))) continue
      const phrase = slice.join('')
      const meaning = glossary[phrase.toLowerCase()]
      if (meaning) {
        out.push({ text: phrase, word: true, meaning })
        i += 2 * n - 1
        matched = true
      }
    }
    if (matched) continue
    out.push({ text: p, word: true, meaning: glossary[p.toLowerCase()] })
    i++
  }
  return out
}
