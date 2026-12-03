import { useEffect, useState } from 'react'
import { Card, Dot, PrimaryButton, LinkButton } from '../components/ui'
import type { AppData, Replacement } from '../types'

const OPTIONS: { key: Replacement; icon: string; label: string; sub: string }[] = [
  { key: 'shuffle', icon: '✳︎', label: 'Cognitive shuffle', sub: 'Random scenes to picture' },
  { key: 'video', icon: '▶', label: 'Relaxing video', sub: 'Ocean, campfire, painting' },
  { key: 'audio', icon: '▤', label: 'Sleep story or music', sub: 'Audio only, screen off' },
]

export default function WindDown({
  data,
  patch,
  appName,
  time,
  onStart,
  onOpenAnyway,
}: {
  data: AppData
  patch: (p: Partial<AppData>) => void
  appName: string
  time: string
  onStart: () => void
  onOpenAnyway: () => void
}) {
  const [breath, setBreath] = useState(3)
  useEffect(() => {
    const id = setInterval(() => setBreath((b) => (b <= 1 ? 3 : b - 1)), 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
          <Dot />
          unreel
        </div>
        <span className="text-[12px] text-white/40">{time}</span>
      </div>

      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">
        You opened {appName}
      </p>
      <h1 className="mb-5 text-[22px] font-bold text-white">Wind-down has started</h1>

      <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-indigo-400/60 transition-all">
        <div className="text-center leading-none">
          <p className="text-xl font-bold text-white">{breath}</p>
          <p className="text-[9px] uppercase tracking-wider text-white/40">breathe</p>
        </div>
      </div>

      <Card className="mb-4">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">Your plan</p>
        <p className="mb-1.5 text-[14px] italic text-white/90">
          "If I open TikTok after 11:30, I'll start a shuffle."
        </p>
        <p className="text-[11px] text-white/35">Set by you this afternoon</p>
      </Card>

      <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">Try instead</p>
      <div className="mb-4 flex flex-col gap-2">
        {OPTIONS.map((o) => (
          <button
            key={o.key}
            onClick={() => patch({ replacement: o.key })}
            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
              data.replacement === o.key
                ? 'border-indigo-400/50 bg-indigo-400/10'
                : 'border-white/5 bg-white/[0.03] hover:bg-white/[0.06]'
            }`}
          >
            <span className="text-base">{o.icon}</span>
            <div className="flex-1">
              <p className="text-[14px] font-medium text-white">{o.label}</p>
              <p className="text-[11px] text-white/40">{o.sub}</p>
            </div>
            {data.replacement === o.key && (
              <span className="rounded-full bg-indigo-400/20 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
                Your pick
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-auto">
        <PrimaryButton onClick={onStart}>Start cognitive shuffle</PrimaryButton>
        <LinkButton onClick={onOpenAnyway}>
          Open {appName} anyway · {data.limitMinutes} min left tonight
        </LinkButton>
      </div>
    </div>
  )
}
