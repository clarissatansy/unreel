import type { Screen } from '../types'
import { STEPS } from '../steps'

export default function Sidebar({
  current,
  onJump,
  onReset,
}: {
  current: Screen
  onJump: (s: Screen) => void
  onReset: () => void
}) {
  const isOnb = current.startsWith('onb-')

  return (
    <div className="w-[320px] shrink-0">
      <h2 className="mb-1 text-lg font-bold text-white">Unreel beta</h2>
      <p className="mb-4 text-[13px] text-white/45">
        Presenter shortcuts. Tap any step to jump there; the app keeps working from that point.
      </p>
      <div className="flex flex-col gap-2">
        {STEPS.map((s) => {
          const active = s.screen === 'onb-welcome' ? isOnb && current === s.screen : current === s.screen
          return (
            <button
              key={s.num}
              onClick={() => onJump(s.screen)}
              className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${
                active
                  ? 'border-indigo-400/60 bg-indigo-400/10'
                  : 'border-white/5 bg-white/[0.03] hover:bg-white/[0.06]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                  active ? 'bg-indigo-400 text-indigo-950' : 'bg-white/10 text-white/50'
                }`}
              >
                {s.num}
              </span>
              <div>
                <p className="text-[14px] font-semibold text-white">{s.title}</p>
                <p className="text-[12px] text-white/40">
                  {s.num} · {s.sub}
                </p>
              </div>
            </button>
          )
        })}
        <button
          onClick={onReset}
          className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-left transition hover:bg-white/[0.06]"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] font-semibold text-white/50">
            ↺
          </span>
          <div>
            <p className="text-[14px] font-semibold text-white">Reset demo</p>
            <p className="text-[12px] text-white/40">Back to a fresh install</p>
          </div>
        </button>
      </div>
    </div>
  )
}
