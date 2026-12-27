import { useEffect, useRef } from 'react'

export interface AnimatedNumberProps {
  value: number
  duration?: number
  prefix?: string
  suffix?: string
  locale?: string
}

export function AnimatedNumber({
  value,
  duration = 550,
  prefix = '',
  suffix = '',
  locale = 'en-US',
}: AnimatedNumberProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const previousRef = useRef(value)

  useEffect(() => {
    const node = spanRef.current
    const start = previousRef.current
    previousRef.current = value
    if (!node || start === value) return

    const formatter = new Intl.NumberFormat(locale)
    const format = (num: number) => `${prefix}${formatter.format(num)}${suffix}`

    const reduced =
      typeof window === 'undefined' ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)

    if (reduced || typeof requestAnimationFrame === 'undefined') {
      node.textContent = format(value)
      return
    }

    let frame = 0
    const startTime = performance.now()
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      node.textContent = format(Math.round(start + (value - start) * eased))
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [value, duration, prefix, suffix, locale])

  const formatted = new Intl.NumberFormat(locale).format(value)
  return (
    <span ref={spanRef} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
