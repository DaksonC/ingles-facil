import { useState } from 'react'
import { motion } from 'motion/react'
import { speak } from '../../lib/speech/tts'
import { countWords, wordDiff, type DiffResult } from '../../lib/text'
import { sfx } from '../../lib/sounds'
import { Button } from '../../ui/Button'
import { Duck } from '../../ui/Duck'
import { MicButton } from '../../ui/MicButton'
import { Panel, StageHeader } from '../../ui/Panel'
import { SpeakButton } from '../../ui/SpeakButton'
import { WordDiffView } from '../../ui/WordDiffView'
import { useAppSettings } from '../../ui/settings-context'
import type { StageProps } from '../session/types'

export function SpeakingStage({ lesson, onDone }: StageProps) {
  const [part, setPart] = useState<'shadow' | 'roleplay'>('shadow')
  const [shadowScores, setShadowScores] = useState<number[]>([])

  return (
    <Panel>
      <StageHeader
        icon="🎙️"
        title="speak"
        subtitle={
          part === 'shadow'
            ? 'Shadowing: ouça e repita imitando o ritmo e a entonação. A nota mostra as palavras que o reconhecimento entendeu.'
            : 'Role-play: o colega faz uma pergunta. Responda falando, com frases completas.'
        }
      />
      {part === 'shadow' ? (
        <Shadowing
          lines={lesson.speaking.shadowing}
          onFinish={(scores) => {
            setShadowScores(scores)
            setPart('roleplay')
          }}
        />
      ) : (
        <Roleplay
          items={lesson.speaking.roleplay}
          onFinish={() => onDone({ accuracy: shadowScores.reduce((a, b) => a + b, 0) / Math.max(1, shadowScores.length) / 100 })}
        />
      )}
    </Panel>
  )
}

function Shadowing({ lines, onFinish }: { lines: string[]; onFinish: (scores: number[]) => void }) {
  const [idx, setIdx] = useState(0)
  const [best, setBest] = useState<number[]>(() => lines.map(() => -1))
  const [diff, setDiff] = useState<DiffResult | null>(null)
  const line = lines[idx]
  const attempted = best[idx] >= 0

  return (
    <div className="space-y-4">
      <p className="font-mono text-xs text-zinc-500">
        Frase {idx + 1}/{lines.length}
      </p>
      <motion.div key={`line-${idx}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 rounded-xl bg-zinc-950 p-5">
        <p className="flex-1 text-2xl font-semibold">{line}</p>
        <SpeakButton text={line} />
        <SpeakButton text={line} rate={0.7} label="🐢" />
      </motion.div>
      <MicButton
        key={`mic-${idx}`}
        onResult={(t) => {
          const d = wordDiff(line, t)
          setDiff(d)
          d.score >= 85 ? sfx.correct() : sfx.wrong()
          setBest((b) => b.map((x, i) => (i === idx ? Math.max(x, d.score) : x)))
        }}
      />
      {diff && <WordDiffView diff={diff} />}
      <div className="flex justify-between">
        <span className="text-sm text-zinc-500">{attempted ? `Melhor nota: ${best[idx]}% · tente de novo se quiser` : 'Fale pelo menos uma vez'}</span>
        <Button
          disabled={!attempted}
          onClick={() => {
            setDiff(null)
            if (idx + 1 >= lines.length) onFinish(best)
            else setIdx(idx + 1)
          }}
        >
          {idx + 1 >= lines.length ? 'Ir para o role-play →' : 'Próxima →'}
        </Button>
      </div>
    </div>
  )
}

function Roleplay({ items, onFinish }: { items: { question: string; sample: string }[]; onFinish: () => void }) {
  const settings = useAppSettings()
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState('')
  const item = items[idx]
  const enough = countWords(answer) >= 3

  return (
    <div className="space-y-4">
      <p className="font-mono text-xs text-zinc-500">
        Pergunta {idx + 1}/{items.length}
      </p>
      <div className="flex items-end gap-3">
        <Duck mood={answer ? (enough ? 'happy' : 'thinking') : 'idle'} say={item.question} />
        <SpeakButton text={item.question} />
      </div>
      <MicButton
        key={`mic-${idx}`}
        onResult={(t) => {
          setAnswer(t)
          countWords(t) >= 3 ? sfx.correct() : sfx.wrong()
        }}
      />
      {answer && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2 rounded-xl bg-zinc-950 p-4">
          <p>
            <span className="text-xs uppercase text-zinc-500">Você disse: </span>
            <span className="font-mono">{answer}</span>
          </p>
          {!enough && <p className="text-sm text-amber-400">Tente uma frase completa (3 palavras ou mais).</p>}
          <p className="flex items-center gap-2 text-sm text-emerald-300">
            Exemplo de resposta: <span className="font-mono text-zinc-200">{item.sample}</span>
            <SpeakButton text={item.sample} />
          </p>
        </motion.div>
      )}
      <div className="flex justify-end">
        <Button
          disabled={!enough}
          onClick={() => {
            setAnswer('')
            if (idx + 1 >= items.length) onFinish()
            else {
              setIdx(idx + 1)
              speak(items[idx + 1].question, { rate: settings.rate, voiceURI: settings.voiceURI })
            }
          }}
        >
          {idx + 1 >= items.length ? 'Próximo estágio →' : 'Próxima pergunta →'}
        </Button>
      </div>
    </div>
  )
}
