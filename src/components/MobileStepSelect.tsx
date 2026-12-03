import type { Screen } from '../types'
import { STEPS } from '../steps'

const RESET_VALUE = '__reset__'

export default function MobileStepSelect({
  current,
  onJump,
  onReset,
}: {
  current: Screen
  onJump: (s: Screen) => void
  onReset: () => void
}) {
  const handleChange = (value: string) => {
    if (value === RESET_VALUE) {
      onReset()
    } else {
      onJump(value as Screen)
    }
  }

  const currentStep = STEPS.find((s) => s.screen === current)

  return (
    <div className="w-full">
      <h2 className="mb-1 text-base font-bold text-white">Unreel beta</h2>
      <p className="mb-3 text-[12px] text-white/45">
        Presenter shortcuts. Pick a step; the app keeps working from that point.
      </p>
      <div className="relative">
        <select
          value={current}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-indigo-400/40 bg-indigo-400/10 py-3 pl-4 pr-10 text-[14px] font-semibold text-white outline-none"
        >
          {STEPS.map((s) => (
            <option key={s.num} value={s.screen} className="bg-[#0d1120] text-white">
              {s.num} · {s.title}
            </option>
          ))}
          <option value={RESET_VALUE} className="bg-[#0d1120] text-white">
            ↺ Reset demo
          </option>
        </select>
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/50">
          ▾
        </span>
      </div>
      {currentStep && (
        <p className="mt-1.5 px-1 text-[11px] text-white/40">{currentStep.sub}</p>
      )}
    </div>
  )
}
