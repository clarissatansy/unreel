import { useEffect, useRef, useState } from 'react'
import { LinkButton } from '../components/ui'

const WORDS = [
  'a sailboat', 'a lighthouse', 'a red umbrella', 'a garden gate', 'a paper crane',
  'a wooden ladder', 'a tea kettle', 'a mountain trail', 'a glass jar', 'a kite string',
  'a park bench', 'a stack of books', 'a ferris wheel', 'a bicycle bell', 'a snow globe',
  'a wicker basket', 'a lantern', 'a river stone', 'a violin case', 'a hammock',
]

function shuffled() {
  const arr = [...WORDS]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export default function Shuffle({
  minutesLeftTonight,
  onFinish,
}: {
  minutesLeftTonight: number
  onFinish: () => void
}) {
  const [seconds, setSeconds] = useState(20 * 60 - 2)
  const [index, setIndex] = useState(1)
  const [paused, setPaused] = useState(false)
  const wordsRef = useRef(shuffled())

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          onFinish()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [paused, onFinish])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % wordsRef.current.length)
    }, 3000)
    return () => clearInterval(id)
  }, [paused])

  const words = wordsRef.current
  const prev = words[(index - 1 + words.length) % words.length]
  const current = words[index]
  const next = words[(index + 1) % words.length]

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <div className="flex h-full flex-col">
      <div className="mb-10 flex items-center justify-between text-[13px]">
        <span className="font-semibold text-white/70">Cognitive shuffle</span>
        <span className="text-white/40">
          {mm}:{ss} left
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
        <p className="text-[15px] text-white/25 transition-opacity">{prev}</p>
        <p className="text-[26px] font-bold text-white transition-opacity">{current}</p>
        <p className="text-[15px] text-white/25 transition-opacity">{next}</p>
      </div>

      <p className="mb-8 text-center text-[13px] text-white/50">
        Picture each one for a few seconds.
        <br />
        Don't connect them.
      </p>

      <button
        onClick={() => setPaused((p) => !p)}
        className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70"
      >
        {paused ? '▶' : '❚❚'}
      </button>

      <p className="mb-3 text-center text-[11px] text-white/30">
        📱 Audio keeps going with your phone face down
      </p>
      <LinkButton onClick={onFinish}>Fall asleep · skip to morning</LinkButton>
      <p className="mt-1 text-center text-[10px] text-white/20">
        {minutesLeftTonight} min saved tonight
      </p>
    </div>
  )
}
