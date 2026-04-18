import type { ReactNode } from 'react'

/** Max content width (mobile column). */
export const FRAME_WIDTH_PX = 430

type TopBarProps = {
  title: string
  subtitle?: string
  right?: ReactNode
  left?: ReactNode
  className?: string
}

export function TopBar({ title, subtitle, right, left, className }: TopBarProps) {
  return (
    <header
      className={`flex h-[56px] w-full shrink-0 items-start border-b border-slate-200/90 bg-white/95 px-4 pt-2.5 backdrop-blur-sm ${className ?? ''}`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-2">
        {left}
        <div className="min-w-0">
          <h1 className="font-heading text-[17px] font-semibold leading-tight tracking-tight text-slate-900">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-0.5 text-[12px] leading-tight text-slate-600">{subtitle}</p>
          ) : null}
        </div>
      </div>
      {right ? <div className="shrink-0 pt-0.5">{right}</div> : null}
    </header>
  )
}

/**
 * Full viewport column: top/bottom use env(safe-area-inset-*) so on real devices only the OS
 * draws status bar / home indicator — no duplicate faux chrome in the web layer.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full justify-center bg-neutral-100">
      <div
        className="relative box-border flex min-h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/90 pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)] pt-[env(safe-area-inset-top,0px)] shadow-sm md:my-4 md:min-h-[min(932px,calc(100dvh-2rem))] md:rounded-2xl md:border md:border-slate-200/80"
        style={{ maxWidth: FRAME_WIDTH_PX }}
      >
        {children}
      </div>
    </div>
  )
}
