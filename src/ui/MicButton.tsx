import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { listen, sttSupported, STT_ERRORS, type Listening } from '../lib/speech/stt'
import { Button } from './Button'

/**
 * Grava a fala e devolve a transcrição. Sem suporte a reconhecimento (ex.: Firefox),
 * mostra um campo de texto para a pessoa digitar o que falou em voz alta.
 */
export function MicButton({ onResult, disabled }: { onResult: (text: string) => void; disabled?: boolean }) {
  const [state, setState] = useState<'idle' | 'listening'>('idle')
  const [interim, setInterim] = useState('')
  const [error, setError] = useState('')
  const [typed, setTyped] = useState('')
  const session = useRef<Listening | null>(null)

  if (!sttSupported()) {
    return (
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (typed.trim()) onResult(typed.trim())
          setTyped('')
        }}
      >
        <input
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="Fale em voz alta e digite o que disse (use Chrome/Edge para o microfone)"
          className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm"
          disabled={disabled}
        />
        <Button type="submit" variant="ghost" disabled={disabled || !typed.trim()}>
          Enviar
        </Button>
      </form>
    )
  }

  const start = () => {
    setError('')
    setInterim('')
    setState('listening')
    const s = listen(setInterim)
    session.current = s
    s.result
      .then((text) => {
        setState('idle')
        if (text) onResult(text)
        else setError(STT_ERRORS['no-speech'])
      })
      .catch((e: Error) => {
        setState('idle')
        setError(STT_ERRORS[e.message] ?? `Erro no microfone: ${e.message}`)
      })
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          disabled={disabled}
          onClick={() => (state === 'listening' ? session.current?.stop() : start())}
          whileTap={{ scale: 0.9 }}
          animate={state === 'listening' ? { boxShadow: ['0 0 0 0 rgba(248,81,73,.6)', '0 0 0 14px rgba(248,81,73,0)'] } : {}}
          transition={{ repeat: state === 'listening' ? Infinity : 0, duration: 1.1 }}
          className={`flex h-12 w-12 items-center justify-center rounded-full text-xl disabled:opacity-40 ${
            state === 'listening' ? 'bg-rose-600' : 'bg-violet-500 hover:bg-violet-400'
          }`}
          title={state === 'listening' ? 'Parar' : 'Falar'}
        >
          {state === 'listening' ? '⏹' : '🎙️'}
        </motion.button>
        <div className="min-h-6 text-sm text-zinc-300">
          {state === 'listening' ? (
            <span className="flex items-center gap-2">
              <Wave /> {interim || 'Ouvindo... fale em inglês'}
            </span>
          ) : (
            <span className="text-zinc-500">Toque no microfone e fale</span>
          )}
        </div>
      </div>
      {error && <p className="text-sm text-amber-400">{error}</p>}
    </div>
  )
}

function Wave() {
  return (
    <span className="flex h-4 items-end gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          className="w-1 rounded bg-rose-400"
          animate={{ height: ['20%', '100%', '35%'] }}
          transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.1, repeatType: 'mirror' }}
        />
      ))}
    </span>
  )
}
