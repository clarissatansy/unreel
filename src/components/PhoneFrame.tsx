import type { ReactNode } from 'react'

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto h-[min(680px,82dvh)] w-[min(340px,88vw)] shrink-0 rounded-[48px] border-4 border-[#1c2236] bg-[#0b0f1d] p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[38px] bg-[#0d1120]">
        <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
        <div className="flex flex-1 flex-col overflow-y-auto px-5 pb-6 pt-8">{children}</div>
      </div>
    </div>
  )
}
