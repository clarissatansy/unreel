import { Card, Eyebrow, Pill, PrimaryButton, Title, Dot } from '../components/ui'
import type { AppData, Replacement } from '../types'

const OPTIONS: { key: Replacement; icon: string; label: string; sub: string; recommended?: boolean }[] = [
  { key: 'shuffle', icon: '✳︎', label: 'Cognitive shuffle', sub: 'Random scenes to picture', recommended: true },
  { key: 'video', icon: '▶', label: 'Relaxing video', sub: 'Ocean, campfire, painting' },
  { key: 'audio', icon: '▤', label: 'Sleep story or music', sub: 'Audio only, screen off' },
  { key: 'meditation', icon: '〰', label: 'Guided meditation', sub: 'Slow breathing, body scan' },
]

export default function OnbPlan({
  data,
  patch,
  next,
}: {
  data: AppData
  patch: (p: Partial<AppData>) => void
  next: () => void
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
          <Dot />
          unreel
        </div>
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/50">
          Step 3 of 4
        </span>
      </div>

      <Eyebrow>Plan now, while you're thinking clearly</Eyebrow>
      <Title>How should tonight end?</Title>

      <Card className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Wind-down starts</p>
          <p className="text-[15px] font-bold text-white">{data.windDownTime}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Target bedtime</p>
          <p className="text-[15px] font-bold text-white">{data.bedtime}</p>
        </div>
      </Card>

      <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
        When I hit my limit, play
      </p>
      <div className="mb-3 flex flex-col gap-2">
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
            {o.recommended && data.replacement === o.key && (
              <span className="rounded-full bg-indigo-400/20 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
                Recommended
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mb-3 flex items-center gap-2">
        <span className="text-[13px] text-white/50">For</span>
        {[10, 20, 30].map((m) => (
          <Pill key={m} active={data.limitMinutes === m} onClick={() => patch({ limitMinutes: m })}>
            {m} min
          </Pill>
        ))}
      </div>

      <Card className="mb-auto">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">My if-then plan</p>
        <p className="text-[13px] italic text-white/80">
          "If I open TikTok after 11:30, I'll start a shuffle."
        </p>
      </Card>

      <PrimaryButton onClick={next}>Save my plan</PrimaryButton>
    </div>
  )
}
