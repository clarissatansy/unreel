import { useEffect, useState } from 'react'
import { Card, Dot, LinkButton, PrimaryButton } from '../components/ui'
import type { AppData } from '../types'

export default function LimitReached({
  data,
  onStartShuffle,
  onStayUp,
  onOpenDMs,
}: {
  data: AppData
  onStartShuffle: () => void
  onStayUp: () => void
  onOpenDMs: () => void
}) {
  const [auto, setAuto] = useState(7)
  const [dmsOpen, setDmsOpen] = useState(false)

  useEffect(() => {
    if (auto <= 0) {
      onStartShuffle()
      return
    }
    const id = setTimeout(() => setAuto((a) => a - 1), 1000)
    return () => clearTimeout(id)
  }, [auto, onStartShuffle])

  return (
    <div className="flex h-full flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
          <Dot />
          unreel
        </div>
        <span className="text-[12px] text-white/40">12:08 AM</span>
      </div>

      <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center rounded-full border-2 border-indigo-400/60">
        <div className="text-center">
          <p className="text-3xl font-bold text-white">0 min</p>
          <p className="text-[10px] uppercase tracking-wider text-white/40">of {data.limitMinutes} left</p>
        </div>
      </div>

      <h1 className="mb-1 text-center text-[20px] font-bold text-white">You've hit tonight's limit</h1>
      <p className="mb-5 text-center text-[13px] text-white/45">
        TikTok and Instagram are paused until 7:00 AM.
      </p>

      <Card className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[14px] font-medium text-white">Messages still work</p>
          <p className="text-[11px] text-white/40">2-minute DM pass</p>
        </div>
        <button
          onClick={() => {
            setDmsOpen(true)
            onOpenDMs()
          }}
          className="rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-white/80"
        >
          {dmsOpen ? 'Open · 1:58' : 'Open DMs'}
        </button>
      </Card>

      <Card className="mb-3 border-indigo-400/40 bg-indigo-400/10">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>✳︎</span>
            <div>
              <p className="text-[14px] font-medium text-white">Cognitive shuffle</p>
              <p className="text-[11px] text-white/45">Starts automatically · 20 min</p>
            </div>
          </div>
          <span className="text-[14px] font-semibold text-white">0:{String(auto).padStart(2, '0')}</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-indigo-400 transition-all"
            style={{ width: `${(auto / 7) * 100}%` }}
          />
        </div>
      </Card>

      <p className="mb-auto text-center text-[11px] text-white/35">
        Points bank: {data.pointsBank} · stopping now keeps every point
      </p>

      <PrimaryButton onClick={onStartShuffle}>Start now</PrimaryButton>
      <LinkButton onClick={onStayUp}>I'm choosing to stay up</LinkButton>
    </div>
  )
}
