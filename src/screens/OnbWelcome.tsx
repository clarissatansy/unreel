import { Card, Eyebrow, PrimaryButton, Title, Dot } from '../components/ui'
import type { AppData } from '../types'

const BARS = [55, 70, 40, 65, 50, 80, 60]

export default function OnbWelcome({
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
          Step 1 of 4
        </span>
      </div>

      <Eyebrow>Welcome to Unreel</Eyebrow>
      <Title>Let's see how you've been sleeping</Title>

      <Card className="mb-3">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
              Last 7 nights
            </p>
            <p className="text-2xl font-bold text-white">6h 05m</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-amber-400">40m</p>
            <p className="text-[11px] text-white/40">reels after 11:30 PM</p>
          </div>
        </div>
        <div className="mb-2 flex h-10 items-end gap-1">
          {BARS.map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-indigo-400/70" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[85%] rounded-full bg-indigo-400" />
        </div>
        <p className="mt-2 text-[11px] text-white/40">55 minutes short of your 7-hour goal</p>
      </Card>

      <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">Connect</p>
      <div className="mb-2 flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="text-lg">♡</span>
          <div>
            <p className="text-[14px] font-medium text-white">Apple Health</p>
            <p className="text-[11px] text-white/40">Sleep time and bedtime</p>
          </div>
        </div>
        <span className="text-[13px] font-semibold text-indigo-300">Connected</span>
      </div>
      <div className="mb-3 flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="text-lg">⏳</span>
          <div>
            <p className="text-[14px] font-medium text-white">Screen Time</p>
            <p className="text-[11px] text-white/40">TikTok and Instagram only</p>
          </div>
        </div>
        {data.screenTimeConnected ? (
          <span className="text-[13px] font-semibold text-indigo-300">Connected</span>
        ) : (
          <button
            onClick={() => patch({ screenTimeConnected: true })}
            className="rounded-full bg-indigo-400 px-3.5 py-1.5 text-[13px] font-semibold text-indigo-950"
          >
            Allow
          </button>
        )}
      </div>
      <p className="mb-auto text-[11px] text-white/35">
        ◌ Your data stays on your phone. Unreel never sees what you watch.
      </p>

      <PrimaryButton onClick={next}>Continue</PrimaryButton>
    </div>
  )
}
