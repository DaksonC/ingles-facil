import type { ReactNode } from 'react'

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 backdrop-blur ${className}`}>{children}</div>
}

export function StageHeader({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <div className="mb-4">
      <h2 className="flex items-center gap-2 text-xl font-bold">
        <span>{icon}</span>
        <span className="font-mono text-violet-300">{title}</span>
      </h2>
      <p className="text-sm text-zinc-400">{subtitle}</p>
    </div>
  )
}
