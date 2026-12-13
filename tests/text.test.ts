import { describe, expect, it } from 'vitest'
import { countWords, includesPhrase, normalize, sameSentence, sentenceBlocks, shuffleNotSame, tokens, wordDiff } from '../src/lib/text'

describe('normalize/tokens', () => {
  it('ignora maiúsculas, pontuação e apóstrofo curvo', () => {
    expect(normalize('Hi, I’m Cruz!')).toBe("hi i'm cruz")
  })
  it('expande contrações', () => {
    expect(tokens("I'm not")).toEqual(['i', 'am', 'not'])
    expect(tokens("It doesn't work")).toEqual(['it', 'does', 'not', 'work'])
  })
  it('trata hífen como espaço', () => {
    expect(tokens('full-stack')).toEqual(['full', 'stack'])
  })
})

describe('sameSentence', () => {
  it('aceita contração ou forma longa', () => {
    expect(sameSentence("I'm a software engineer.", 'I am a software engineer')).toBe(true)
  })
  it('rejeita ordem diferente', () => {
    expect(sameSentence('Are you a developer?', 'You are a developer?')).toBe(false)
  })
})

describe('wordDiff', () => {
  it('100% quando igual', () => {
    expect(wordDiff('We deploy on Fridays.', 'we deploy on fridays').score).toBe(100)
  })
  it('marca palavras faltando', () => {
    const d = wordDiff('She reviews the pull requests', 'she review the pull requests')
    expect(d.words.map((w) => w.ok)).toEqual([true, false, true, true, true])
    expect(d.score).toBeLessThan(100)
    expect(d.score).toBeGreaterThan(60)
  })
  it('penaliza palavras extras', () => {
    expect(wordDiff('I work with React', 'I work with with React and Vue').score).toBeLessThan(100)
  })
  it('0 quando nada foi dito', () => {
    expect(wordDiff('Hello', '').score).toBe(0)
  })
})

describe('utilitários', () => {
  it('blocos mantêm pontuação', () => {
    expect(sentenceBlocks("I'm from Brazil.")).toEqual(["I'm", 'from', 'Brazil.'])
  })
  it('shuffleNotSame muda a ordem', () => {
    const arr = [1, 2, 3, 4]
    for (let i = 0; i < 20; i++) expect(shuffleNotSame(arr)).not.toEqual(arr)
  })
  it('conta palavras e procura expressões', () => {
    expect(countWords("I'm happy")).toBe(3)
    expect(includesPhrase('Hi! I work as a dev.', 'I work as')).toBe(true)
    expect(includesPhrase('I worked as a dev.', 'I work as')).toBe(false)
    expect(includesPhrase('Where are you from?', '?')).toBe(true)
  })
})
