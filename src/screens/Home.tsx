import type { AppData } from '../types'

const ROW1 = [
  { name: 'TikTok', icon: '♪', bg: 'bg-black', fg: 'text-white' },
  { name: 'Instagram', icon: '◎', bg: 'bg-gradient-to-br from-fuchsia-500 to-amber-400', fg: 'text-white' },
  { name: 'Messages', icon: '✉', bg: 'bg-green-500', fg: 'text-white' },
  { name: 'Unreel', icon: 'u', bg: 'bg-indigo-500', fg: 'text-white' },
]
const ROW2 = [
  { name: 'Clock', icon: '◷', bg: 'bg-neutral-700', fg: 'text-white' },
  { name: 'Notes', icon: '✎', bg: 'bg-amber-400', fg: 'text-black' },
  { name: 'Music', icon: '♫', bg: 'bg-rose-500', fg: 'text-white' },
  { name: 'Photos', icon: '✺', bg: 'bg-gradient-to-br from-violet-400 to-amber-300', fg: 'text-white' },
]

export default function Home({
  data,
  time,
  onOpenApp,
}: {
  data: AppData
  time: string
  onOpenApp: (app: string) => void
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-white/90">{time}</span>
        <span className="text-[11px] text-white/40">
          Wind-down on · {data.limitMinutes} min left
        </span>
      </div>

      {[ROW1, ROW2].map((row, ri) => (
        <div key={ri} className="mb-5 grid grid-cols-4 gap-4">
          {row.map((app) => (
            <button
              key={app.name}
              onClick={() => onOpenApp(app.name)}
              className="flex flex-col items-center gap-1.5"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-semibold ${app.bg} ${app.fg}`}
              >
                {app.icon}
              </span>
              <span className="text-[11px] text-white/60">{app.name}</span>
            </button>
          ))}
        </div>
      ))}

      <div className="mt-auto pb-2 text-center text-[12px] text-white/30">
        Tap TikTok or Instagram
      </div>
      <p className="text-center text-[11px] text-white/20">{data.limitMinutes} min left tonight</p>
    </div>
  )
}
