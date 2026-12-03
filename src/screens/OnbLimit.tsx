import { Card, Eyebrow, Pill, PrimaryButton, Title, Toggle, Dot } from '../components/ui'
import type { AppData } from '../types'

const BARS = [45, 60, 30, 70, 50, 85, 40]

export default function OnbLimit({
  data,
  patch,
  next,
}: {
  data: AppData
  patch: (p: Partial<AppData>) => void
  next: () => void
}) {
  const toggles: [string, keyof AppData][] = [
    ['Wind-down reminder', 'healthConnected'],
    ['Reel prevention', 'healthConnected'],
    ['Sleep replacement', 'healthConnected'],
    ['Morning recap', 'healthConnected'],
  ]

  return (
    <div className="flex h-full flex-col">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
          <Dot />
          unreel
        </div>
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/50">
          Step 2 of 4
        </span>
      </div>

      <Eyebrow>Set in the daytime</Eyebrow>
      <Title>Here's your nightly reel limit</Title>

      <Card className="mb-3">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Your usual</p>
            <p className="text-lg font-bold text-white/30 line-through">{data.usualMinutes} min</p>
          </div>
          <span className="text-white/30">→</span>
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Suggested limit</p>
            <p className="text-2xl font-bold text-indigo-300">{data.limitMinutes} min</p>
          </div>
        </div>
        <div className="mb-3 flex h-10 items-end gap-1">
          {BARS.map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-white/15" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          {[15, 20, 25].map((m) => (
            <Pill key={m} active={data.limitMinutes === m} onClick={() => patch({ limitMinutes: m })}>
              {m}
            </Pill>
          ))}
          <span className="ml-auto rounded-full bg-indigo-400/15 px-2.5 py-1 text-[11px] font-medium text-indigo-300">
            Personalized
          </span>
        </div>
      </Card>

      <Card className="mb-3">
        <div className="mb-1 flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Your points bank</p>
          <p className="text-lg font-bold text-white">{data.pointsBank}</p>
        </div>
        <p className="text-[11px] text-white/40">
          You started the semester with 1,000. Go past your limit and you lose 10.
        </p>
      </Card>

      <Card className="mb-auto !p-3">
        <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">
          On by default
        </p>
        <div className="flex flex-col gap-3 px-1">
          {toggles.map(([label]) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-[14px] text-white/85">{label}</span>
              <Toggle on onClick={() => {}} />
            </div>
          ))}
        </div>
      </Card>

      <PrimaryButton onClick={next}>Lock in my {data.limitMinutes}-minute limit</PrimaryButton>
    </div>
  )
}
