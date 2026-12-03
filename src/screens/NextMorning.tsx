import { Card, Dot, PrimaryButton } from '../components/ui'
import type { AppData } from '../types'

export default function NextMorning({
  data,
  onSeeLeaderboard,
}: {
  data: AppData
  onSeeLeaderboard: () => void
}) {
  const pct = Math.round((data.pointsBank / data.pointsMax) * 100)
  const minsToGo = Math.max(0, data.sleepGoalHours * 60 - 6 * 60 - 25)

  return (
    <div className="flex h-full flex-col">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
          <Dot />
          unreel
        </div>
        <span className="text-[12px] text-white/40">7:40 AM</span>
      </div>

      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">Good morning</p>
      <h1 className="mb-1 text-[22px] font-bold leading-tight text-white">
        You scrolled {data.minutesSavedLastNight} fewer minutes last night
      </h1>
      <p className="mb-5 text-[13px] text-white/50">
        That's about {data.sleptDeltaMinutes} more minutes of sleep.
      </p>

      <Card className="mb-3">
        <div className="mb-2 flex items-end justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Slept</span>
          <span className="text-[11px] text-white/35">{minsToGo} min to go</span>
        </div>
        <p className="mb-2 text-xl font-bold text-white">
          {data.sleptLastNight} <span className="text-[13px] font-medium text-indigo-300">+{data.sleptDeltaMinutes}m vs usual</span>
        </p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[90%] rounded-full bg-indigo-400" />
        </div>
        <p className="mt-2 text-[11px] text-white/35">Goal {data.sleepGoalHours}h+</p>
      </Card>

      <Card className="mb-3">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Points bank</span>
          <span className="text-lg font-bold text-white">
            {data.pointsBank} <span className="text-[12px] font-normal text-white/35">/ {data.pointsMax}</span>
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-indigo-400" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-white/35">Goal kept last night · no points lost</p>
      </Card>

      <Card className="mb-auto">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[13px] font-semibold text-white">{data.streak}-night streak</span>
          <span className="text-[11px] text-white/35">Best {data.bestStreak}</span>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] ${
                i < data.streak ? 'bg-indigo-400 text-indigo-950' : 'border border-white/15 text-white/20'
              }`}
            >
              {i < data.streak ? '✓' : ''}
            </span>
          ))}
        </div>
      </Card>

      <PrimaryButton onClick={onSeeLeaderboard}>See the leaderboard</PrimaryButton>
    </div>
  )
}
