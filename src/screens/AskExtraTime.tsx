import { useEffect, useState } from 'react'
import { Card, Dot, PrimaryButton } from '../components/ui'
import type { AppData } from '../types'

export default function AskExtraTime({
  data,
  onKeepPlan,
  onRequestExtra,
}: {
  data: AppData
  onKeepPlan: () => void
  onRequestExtra: () => void
}) {
  const [secondsLeft, setSecondsLeft] = useState(5)
  useEffect(() => {
    if (secondsLeft <= 0) return
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [secondsLeft])

  const ready = secondsLeft <= 0
  const newBank = data.pointsBank - 10

  return (
    <div className="flex h-full flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
          <Dot />
          unreel
        </div>
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/50">
          0 min left tonight
        </span>
      </div>

      <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-indigo-400/60">
        <div className="text-center">
          <p className="text-3xl font-bold text-white">{secondsLeft}</p>
          <p className="text-[10px] uppercase tracking-wider text-white/40">seconds</p>
        </div>
      </div>

      <h1 className="mb-1 text-center text-[20px] font-bold text-white">Take a breath first</h1>
      <p className="mb-5 text-center text-[13px] text-white/45">
        You can ask for a little more, but it costs points
        <br />
        and won't start right away.
      </p>

      <Card className="mb-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] text-white/60">Extra time</span>
          <span className="text-[14px] font-semibold text-white">+10 min</span>
        </div>
        <div className="mb-2 flex items-center justify-between border-t border-white/5 pt-2">
          <span className="text-[13px] text-white/60">Points lost</span>
          <span className="text-[14px] font-semibold text-amber-400">−10</span>
        </div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] text-white/60">Your bank</span>
          <span className="text-[14px] font-semibold text-white">
            {data.pointsBank} <span className="text-amber-400">{newBank}</span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-white/60">Dream Team rank</span>
          <span className="text-[14px] font-semibold text-white">2nd</span>
        </div>
      </Card>

      <p className="mb-1 text-[11px] text-white/30">🔒 One extension per night, 10 min max</p>
      <p className="mb-auto text-[11px] text-white/30">🔒 Not available tomorrow night</p>

      <PrimaryButton onClick={onKeepPlan}>Keep my plan</PrimaryButton>
      <button
        onClick={onRequestExtra}
        disabled={!ready}
        className="w-full py-3 text-center text-[13px] font-medium text-white/40 transition disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:text-white/70"
      >
        {ready ? 'Request 10 min · −10 points' : `Request 10 min · −10 points · ${secondsLeft}s wait`}
      </button>
    </div>
  )
}
