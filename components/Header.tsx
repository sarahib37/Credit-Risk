import { ShieldCheck, UserRound } from 'lucide-react'
import React from 'react'

type Props = {}

export default function Header({}: Props) {
  return (
    <header className="border-b border-border bg-card">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-base font-semibold leading-tight">CrediScope</span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <span className="hidden text-[10px] font-semibold uppercase tracking-wide text-muted-foreground sm:inline">
              Credit Risk Intelligence
            </span> 
          </div>
        </div>
      </header>
  )
}