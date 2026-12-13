import { useEffect, useRef, useState } from 'react'
import { exportBackup, importBackup, saveSettings } from '../../lib/db/progress'
import { englishVoices, onVoicesReady, speak } from '../../lib/speech/tts'
import { sttSupported } from '../../lib/speech/stt'
import { Button } from '../../ui/Button'
import { Panel, StageHeader } from '../../ui/Panel'
import { useAppSettings } from '../../ui/settings-context'

export function Settings({ onExit }: { onExit: () => void }) {
  const settings = useAppSettings()
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [msg, setMsg] = useState('')
  const file = useRef<HTMLInputElement>(null)

  useEffect(() => onVoicesReady(() => setVoices(englishVoices())), [])

  const download = async () => {
    const data = await exportBackup()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `ingles-facil-backup-${data.exportedAt.slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    setMsg('Backup exportado.')
  }

  const upload = async (f: File) => {
    try {
      await importBackup(JSON.parse(await f.text()))
      setMsg('Backup importado com sucesso.')
    } catch (e) {
      setMsg(`Não foi possível importar: ${(e as Error).message}`)
    }
  }

  return (
    <Panel className="space-y-6">
      <StageHeader icon="⚙️" title="config" subtitle="Voz, velocidade, sons e backup do seu progresso." />

      <section className="space-y-2">
        <h3 className="font-semibold">Voz em inglês</h3>
        <select
          value={settings.voiceURI ?? ''}
          onChange={(e) => saveSettings({ voiceURI: e.target.value || undefined })}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
        >
          <option value="">Automática (melhor en-US disponível)</option>
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name} ({v.lang})
            </option>
          ))}
        </select>
        <label className="flex items-center gap-3 text-sm">
          Velocidade: <b className="font-mono">{settings.rate.toFixed(2)}x</b>
          <input
            type="range"
            min={0.6}
            max={1.3}
            step={0.05}
            value={settings.rate}
            onChange={(e) => saveSettings({ rate: Number(e.target.value) })}
            className="flex-1"
          />
        </label>
        <Button variant="ghost" onClick={() => speak('Hi! I am your English coach. Let us practice every day.', { rate: settings.rate, voiceURI: settings.voiceURI })}>
          🔊 Testar voz
        </Button>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold">Microfone</h3>
        <p className="text-sm text-zinc-400">
          {sttSupported()
            ? 'Reconhecimento de fala disponível neste navegador. ✔'
            : 'Este navegador não tem reconhecimento de fala. Use Chrome ou Edge para treinar a fala com nota; aqui você pode digitar o que falou.'}
        </p>
      </section>

      <section className="space-y-2">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={settings.sounds} onChange={(e) => saveSettings({ sounds: e.target.checked })} />
          Efeitos sonoros
        </label>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold">Backup</h3>
        <p className="text-sm text-zinc-400">O progresso fica salvo só neste navegador. Exporte de vez em quando para não perder.</p>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={download}>
            ⬇ Exportar JSON
          </Button>
          <Button variant="ghost" onClick={() => file.current?.click()}>
            ⬆ Importar JSON
          </Button>
          <input ref={file} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </div>
        {msg && <p className="text-sm text-emerald-400">{msg}</p>}
      </section>

      <Button onClick={onExit}>← Voltar</Button>
    </Panel>
  )
}
