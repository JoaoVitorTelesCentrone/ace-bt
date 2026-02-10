"use client"

import { useEffect, useState } from "react"

function getTargetDate() {
  if (typeof window === "undefined") return new Date()
  const key = "ace-bt-promo-target"
  const stored = localStorage.getItem(key)
  if (stored) {
    const date = new Date(stored)
    if (date.getTime() > Date.now()) return date
  }
  const target = new Date(Date.now() + 5 * 60 * 60 * 1000)
  localStorage.setItem(key, target.toISOString())
  return target
}

function calcTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="flex h-14 w-14 items-center justify-center border-2 border-accent bg-foreground font-display text-2xl font-bold tabular-nums text-background sm:h-16 sm:w-16 sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1.5 text-[11px] font-bold uppercase tracking-wider text-background/70">
        {label}
      </span>
    </div>
  )
}

export function PromoTimer() {
  const [target, setTarget] = useState<Date | null>(null)
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const t = getTargetDate()
    setTarget(t)
    setTime(calcTimeLeft(t))
  }, [])

  useEffect(() => {
    if (!target) return
    const interval = setInterval(() => {
      setTime(calcTimeLeft(target))
    }, 1000)
    return () => clearInterval(interval)
  }, [target])

  return (
    <section className="bg-accent">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-6 py-5 md:flex-row md:justify-center md:gap-8 md:py-4">
        {/* Left side - promo text */}
        <div className="flex flex-col items-center gap-1 md:items-end">
          <div className="flex items-center gap-2">
            <svg
              className="h-5 w-5 animate-pulse text-accent-foreground"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="font-display text-lg font-bold uppercase tracking-tight text-accent-foreground sm:text-xl">
              Oferta Relampago
            </span>
          </div>
          <p className="text-sm font-medium text-accent-foreground/70">
            Preco promocional por tempo limitado!
          </p>
        </div>

        {/* Separator */}
        <div className="hidden h-12 w-px bg-accent-foreground/20 md:block" />

        {/* Timer */}
        <div className="flex items-center gap-3">
          <TimeBox value={time.hours} label="Horas" />
          <span className="mt-[-18px] font-display text-2xl font-bold text-accent-foreground/60">:</span>
          <TimeBox value={time.minutes} label="Min" />
          <span className="mt-[-18px] font-display text-2xl font-bold text-accent-foreground/60">:</span>
          <TimeBox value={time.seconds} label="Seg" />
        </div>
      </div>
    </section>
  )
}
