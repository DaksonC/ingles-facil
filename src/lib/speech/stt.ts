/* Reconhecimento de fala (Web Speech API). Funciona no Chrome e no Edge. */

type SpeechRecognitionResultLike = { isFinal: boolean; 0: { transcript: string } }
type SpeechRecognitionEventLike = { resultIndex: number; results: ArrayLike<SpeechRecognitionResultLike> }
type SpeechRecognitionLike = {
  lang: string
  interimResults: boolean
  continuous: boolean
  maxAlternatives: number
  onresult: ((e: SpeechRecognitionEventLike) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike

function ctor(): SpeechRecognitionCtor | undefined {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as { SpeechRecognition?: SpeechRecognitionCtor; webkitSpeechRecognition?: SpeechRecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export function sttSupported(): boolean {
  return !!ctor()
}

export type Listening = {
  /** resolve com a transcrição final ('' se nada foi ouvido) */
  result: Promise<string>
  stop: () => void
}

export const STT_ERRORS: Record<string, string> = {
  'not-allowed': 'O navegador bloqueou o microfone. Libere o acesso nas permissões do site.',
  'no-speech': 'Não ouvi nada. Tente falar mais perto do microfone.',
  network: 'O reconhecimento de fala precisa de internet neste navegador.',
  'audio-capture': 'Nenhum microfone encontrado.',
}

/** Começa a ouvir em inglês. Chama onInterim com o texto parcial enquanto a pessoa fala. */
export function listen(onInterim?: (text: string) => void): Listening {
  const C = ctor()
  if (!C) return { result: Promise.reject(new Error('unsupported')), stop: () => {} }
  const rec = new C()
  rec.lang = 'en-US'
  rec.interimResults = true
  rec.continuous = false
  rec.maxAlternatives = 1
  let finalText = ''
  const result = new Promise<string>((resolve, reject) => {
    rec.onresult = (e) => {
      let interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) finalText += r[0].transcript
        else interim += r[0].transcript
      }
      onInterim?.((finalText + ' ' + interim).trim())
    }
    rec.onerror = (e) => {
      if (e.error === 'no-speech' || e.error === 'aborted') return
      reject(new Error(e.error))
    }
    rec.onend = () => resolve(finalText.trim())
  })
  rec.start()
  return { result, stop: () => rec.stop() }
}
