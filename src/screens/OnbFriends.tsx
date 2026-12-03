import { Card, Eyebrow, PrimaryButton, Title, Dot } from '../components/ui'
import type { AppData } from '../types'

export default function OnbFriends({
  data,
  next,
}: {
  data: AppData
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
          Step 4 of 4
        </span>
      </div>

      <Eyebrow>Better together</Eyebrow>
      <Title>Bring your friends</Title>
      <p className="-mt-2 mb-4 text-[13px] text-white/50">
        Compete on who keeps the most points this week.
      </p>

      <Card className="mb-3">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">Group name</p>
        <p className="text-[15px] font-semibold text-white">{data.groupName}</p>
      </Card>

      <Card className="mb-3 flex items-center justify-between !py-3">
        <div className="flex items-center gap-2">
          <span className="text-white/40">🔗</span>
          <span className="text-[13px] text-white/60">unreel.app/join/dream-team</span>
        </div>
        <button className="rounded-full bg-indigo-400 px-4 py-1.5 text-[13px] font-semibold text-indigo-950">
          Share
        </button>
      </Card>

      <Card className="mb-auto !p-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Members</p>
          <p className="text-[11px] text-white/40">{data.members.length} of 8</p>
        </div>
        <div className="flex flex-col gap-2.5 px-1">
          {data.members.map((m) => (
            <div key={m.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-400/20 text-[12px] font-semibold text-indigo-200">
                  {m.name[0]}
                </span>
                <span className="text-[14px] text-white/85">{m.name}</span>
              </div>
              <span
                className={`text-[12px] font-medium ${
                  m.status === 'Joined' ? 'text-indigo-300' : 'text-white/35'
                }`}
              >
                {m.status}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <PrimaryButton onClick={next}>Start group</PrimaryButton>
    </div>
  )
}
