import { useState } from 'react'
import { motion } from 'motion/react'
import { countWords, includesPhrase } from '../../lib/text'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { Panel, StageHeader } from '../../ui/Panel'
import { SpeakButton } from '../../ui/SpeakButton'
import type { StageProps } from '../session/types'

export function WritingStage({ lesson, onDone }: StageProps) {
  const { writing } = lesson
  const [text, setText] = useState('')
  const [committed, setCommitted] = useState(false)
  const words = countWords(text)
  const checks = writing.mustUse.map((p) => ({ phrase: p, ok: includesPhrase(text, p) }))
  const wordsOk = words >= writing.minWords
  const ready = wordsOk && checks.every((c) => c.ok)

  return (
    <Panel>
      <StageHeader icon="⌨️" title="write" subtitle="Escreva um texto curto e real. Quando os checks ficarem verdes, faça o commit." />
      <div className="mb-3 rounded-xl bg-zinc-950 p-4">
        <p className="text-lg font-semibold">{writing.prompt}</p>
        <p className="text-sm text-zinc-400">{writing.promptPt}</p>
      </div>
      <textarea
        value={text}
        disabled={committed}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        spellCheck
        lang="en"
        placeholder="Start typing in English..."
        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-3 font-mono leading-7"
      />
      <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
        <Check ok={wordsOk} label={`${words}/${writing.minWords} palavras`} />
        {checks.map((c) => (
          <Check key={c.phrase} ok={c.ok} label={`usa "${c.phrase}"`} />
        ))}
      </div>

      {!committed ? (
        <div className="mt-4 flex justify-end">
          <Button
            variant="ok"
            disabled={!ready}
            onClick={() => {
              sfx.correct()
              setCommitted(true)
            }}
          >
            git commit -m "my text"
          </Button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-3">
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4">
            <p className="mb-1 flex items-center gap-2 text-sm text-emerald-300">
              Exemplo de resposta para comparar <SpeakButton text={writing.example} />
            </p>
            <p className="font-mono">{writing.example}</p>
          </div>
          <p className="text-sm text-zinc-400">
            Compare com o seu texto: a estrutura das frases está parecida? Leia o seu texto em voz alta uma vez antes de seguir. (A correção automática por IA vem numa próxima versão.)
          </p>
          <div className="flex justify-end">
            <Button onClick={() => onDone({ accuracy: 1, extra: { writing: text } })}>Próximo estágio →</Button>
          </div>
        </motion.div>
      )}
    </Panel>
  )
}

function Check({ ok, label }: { ok: boolean; label: string }) {
  return (
    <motion.span
      animate={{ scale: ok ? [1, 1.15, 1] : 1 }}
      className={`rounded-full border px-2 py-0.5 ${ok ? 'border-emerald-500 text-emerald-300' : 'border-zinc-700 text-zinc-500'}`}
    >
      {ok ? '✔' : '○'} {label}
    </motion.span>
  )
}
