let ctx: AudioContext | null = null
let enabled = true

export function setSoundsEnabled(v: boolean) {
  enabled = v
}

function beep(freqs: number[], duration = 0.09, type: OscillatorType = 'sine') {
  if (!enabled || typeof window === 'undefined') return
  try {
    ctx ??= new AudioContext()
    const c = ctx
    freqs.forEach((f, i) => {
      const osc = c.createOscillator()
      const gain = c.createGain()
      osc.type = type
      osc.frequency.value = f
      const t0 = c.currentTime + i * duration
      gain.gain.setValueAtTime(0.0001, t0)
      gain.gain.exponentialRampToValueAtTime(0.15, t0 + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
      osc.connect(gain).connect(c.destination)
      osc.start(t0)
      osc.stop(t0 + duration + 0.02)
    })
  } catch {
    /* áudio indisponível: segue sem som */
  }
}

export const sfx = {
  correct: () => beep([660, 880]),
  wrong: () => beep([220, 180], 0.12, 'triangle'),
  click: () => beep([520], 0.04),
  stage: () => beep([523, 659, 784], 0.08),
  deploy: () => beep([523, 659, 784, 1047], 0.12),
}
