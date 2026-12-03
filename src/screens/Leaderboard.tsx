import { Card, Dot, PrimaryButton } from '../components/ui'
import type { AppData } from '../types'

export default function Leaderboard({
  data,
  onStartAnotherNight,
}: {
  data: AppData
  onStartAnotherNight: () => void
}) {
  const max = Math.max(...data.leaderboard.map((e) => e.points))

  return (
    <div className="flex h-full flex-col">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
          <Dot />
          unreel
        </div>
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/50">
          Week {data.week} of {data.totalWeeks}
        </span>
      </div>

      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">
        Your friend group
      </p>
      <h1 className="mb-1 text-[22px] font-bold text-white">{data.groupName}</h1>
      <p className="mb-4 text-[12px] text-white/40">Ranking resets Sunday</p>

      <div className="mb-3 flex gap-2.5">
        <Card className="flex-1">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">My streak</p>
          <p className="text-lg font-bold text-white">{data.streak} nights</p>
          <p className="text-[11px] text-white/35">Best {data.bestStreak}</p>
        </Card>
        <Card className="flex-1">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">My points bank</p>
          <p className="text-lg font-bold text-white">{data.pointsBank}</p>
          <p className="text-[11px] text-white/35">of {data.pointsMax} left</p>
        </Card>
      </div>

      <Card className="mb-3 !p-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">This week's ranking</p>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Points left</p>
        </div>
        <div className="flex flex-col gap-2.5 px-1">
          {data.leaderboard.map((e, i) => (
            <div key={e.name} className="flex items-center gap-2.5">
              <span className="w-3 text-[12px] text-white/35">{i + 1}</span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
                  e.isMe ? 'bg-indigo-400 text-indigo-950' : 'bg-white/10 text-white/70'
                }`}
              >
                {e.isMe ? 'Y' : e.name[0]}
              </span>
              <div className="flex-1">
                <div className="mb-1 flex items-center justify-between">
                  <span className={`text-[13px] ${e.isMe ? 'font-semibold text-white' : 'text-white/80'}`}>
                    {e.name}
                  </span>
                  <span className="text-[13px] font-semibold text-white">{e.points}</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${e.isMe ? 'bg-indigo-400' : 'bg-white/25'}`}
                    style={{ width: `${(e.points / max) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <p className="mb-auto text-[11px] text-white/30">
        Everyone starts with 1,000 points and loses 10 each time they break their own goal, scored
        against their own limit.
      </p>

      <PrimaryButton onClick={onStartAnotherNight}>Start another night</PrimaryButton>
    </div>
  )
}
