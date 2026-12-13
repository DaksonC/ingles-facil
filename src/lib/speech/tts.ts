export type TtsOptions = { rate?: number; voiceURI?: string }

export function ttsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function englishVoices(): SpeechSynthesisVoice[] {
  if (!ttsSupported()) return []
  return window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'))
}

/** Escolhe a voz: a configurada, senão uma en-US "natural"/Google/Microsoft, senão qualquer en. */
export function pickVoice(voiceURI?: string): SpeechSynthesisVoice | undefined {
  const voices = englishVoices()
  if (voiceURI) {
    const v = voices.find((x) => x.voiceURI === voiceURI)
    if (v) return v
  }
  const us = voices.filter((v) => v.lang.toLowerCase() === 'en-us')
  return (
    us.find((v) => /natural|online/i.test(v.name)) ??
    us.find((v) => /google|microsoft/i.test(v.name)) ??
    us[0] ??
    voices[0]
  )
}

/** Fala o texto em inglês. A promessa resolve quando termina (ou é cancelada). */
export function speak(text: string, opts: TtsOptions = {}): Promise<void> {
  if (!ttsSupported()) return Promise.resolve()
  const synth = window.speechSynthesis
  synth.cancel()
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text)
    const voice = pickVoice(opts.voiceURI)
    if (voice) u.voice = voice
    u.lang = voice?.lang ?? 'en-US'
    u.rate = opts.rate ?? 0.95
    u.onend = () => resolve()
    u.onerror = () => resolve()
    synth.speak(u)
  })
}

export function stopSpeaking() {
  if (ttsSupported()) window.speechSynthesis.cancel()
}

/** As vozes carregam de forma assíncrona no Chrome. */
export function onVoicesReady(cb: () => void): () => void {
  if (!ttsSupported()) return () => {}
  const synth = window.speechSynthesis
  synth.addEventListener('voiceschanged', cb)
  cb()
  return () => synth.removeEventListener('voiceschanged', cb)
}
