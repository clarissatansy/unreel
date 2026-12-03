import type { ButtonHTMLAttributes, ReactNode } from 'react'

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300/70">
      {children}
    </p>
  )
}

export function Title({ children }: { children: ReactNode }) {
  return <h1 className="mb-4 text-[22px] font-bold leading-tight text-white">{children}</h1>
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-white/5 bg-white/[0.04] p-4 ${className}`}
    >
      {children}
    </div>
  )
}

export function PrimaryButton({
  children,
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`w-full rounded-xl bg-indigo-400 py-3.5 text-center text-[15px] font-semibold text-indigo-950 transition hover:bg-indigo-300 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  )
}

export function LinkButton({
  children,
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`w-full py-2 text-center text-[13px] text-white/40 underline decoration-white/20 underline-offset-2 transition hover:text-white/70 ${className}`}
    >
      {children}
    </button>
  )
}

export function Pill({
  active,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      {...props}
      className={`flex h-9 min-w-9 items-center justify-center rounded-full px-3 text-[13px] font-medium transition ${
        active
          ? 'bg-indigo-400 text-indigo-950'
          : 'bg-white/[0.06] text-white/60 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  )
}

export function Toggle({ on, onClick }: { on: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`relative h-6 w-10 shrink-0 rounded-full transition ${
        on ? 'bg-indigo-400' : 'bg-white/10'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
          on ? 'translate-x-4' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

export function Dot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
}
