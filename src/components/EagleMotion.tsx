import { useEffect, useRef } from 'react'
import { brandLogo } from '../data'
import { company } from '../config'
import { ImageWithFade } from './ui/image-with-fade'

/**
 * Signature homepage hero emblem with eagle flight-path arrival oriented and
 * proportioned to match the eagle mark inside ETA's logo, adapting automatically
 * to the active light or dark color scheme for crisp contrast.
 */
export function HeroEagleArrival({ fullName }: { fullName: string }) {
  return (
    <div className="hero-identity" aria-hidden="true">
      <div className="hero-orbit">
        <span className="hero-axis" />

        <svg className="hero-flight-arc" viewBox="0 0 360 360" fill="none">
          <defs>
            <linearGradient id="eta-flight-grad" x1="36" y1="74" x2="180" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--eagle-stroke)" stopOpacity="0" />
              <stop offset="65%" stopColor="var(--eagle-stroke)" stopOpacity="0.65" />
              <stop offset="100%" stopColor="var(--eagle-stroke)" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            className="hero-flight-path"
            d="M 36 74 C 102 32, 168 92, 180 212"
            stroke="url(#eta-flight-grad)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="340"
          />
        </svg>

        {/* Eagle silhouette oriented right-facing, wings sweeping upward to match ETA logo */}
        <svg className="hero-eagle-flyer" viewBox="0 0 160 96" fill="none">
          {/* Left wing */}
          <path
            className="eagle-wing-draw"
            d="M72 64 C55 48, 35 30, 14 14 C23 32, 34 46, 48 56 C31 48, 18 40, 8 33 C22 50, 39 60, 56 64 C40 65, 27 65, 16 63 C32 72, 52 73, 66 68"
            stroke="var(--eagle-stroke)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="var(--eagle-fill)"
          />
          {/* Right wing */}
          <path
            className="eagle-wing-draw"
            d="M88 64 C105 48, 125 30, 146 14 C137 32, 126 46, 112 56 C129 48, 142 40, 152 33 C138 50, 121 60, 104 64 C120 65, 133 65, 144 63 C128 72, 108 73, 94 68"
            stroke="var(--eagle-stroke)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="var(--eagle-fill)"
          />
          {/* Eagle head & torso facing right */}
          <path
            className="eagle-wing-draw"
            d="M79 86 C75 76, 72 62, 74 47 C75 39, 77 35, 81 33 C84 32, 87 33, 89 35 L96 38 L88 41 C87 48, 86 56, 86 64 C85 73, 83 80, 79 86 Z"
            fill="var(--eagle-head)"
            stroke="var(--eagle-stroke)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>

        <svg className="hero-wing-crest" viewBox="0 0 360 360" fill="none">
          <path
            className="wing-crest-path"
            d="M52 246 C38 210, 34 166, 48 122 M308 246 C322 210, 326 166, 312 122"
            stroke="var(--eagle-stroke)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>

        <div className="hero-emblem">
          <ImageWithFade
            asset={brandLogo}
            name={company.name}
            decorative
            eager
            priority
            fallback={<bdi>ETA</bdi>}
          />
          <span className="hero-emblem-sheen" />
        </div>
      </div>
      <div className="hero-caption">
        <bdi>{fullName}</bdi>
      </div>
    </div>
  )
}

export function EagleWingDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`eagle-divider ${className}`} aria-hidden="true">
      <span className="eagle-divider-line" />
      <svg width="64" height="22" viewBox="0 0 64 22" fill="none">
        <path
          d="M2 14 C12 14, 21 10, 29 3 L32 16 L35 3 C43 10, 52 14, 62 14 C52 17, 42 18, 32 19 C22 18, 12 17, 2 14 Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.14"
        />
      </svg>
      <span className="eagle-divider-line" />
    </div>
  )
}

export function HeroNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let animationId = 0
    const pointer = { x: -999, y: -999 }

    const nodeCount = 26
    const nodes = Array.from({ length: nodeCount }, (_, index) => ({
      x: ((index * 37) % 100) / 100,
      y: ((index * 53) % 100) / 100,
      vx: (((index % 5) - 2) * 0.00018) || 0.00012,
      vy: ((((index + 2) % 5) - 2) * 0.00014) || -0.0001,
    }))

    function resize() {
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function readColor() {
      const dark = document.documentElement.dataset.theme === 'dark'
      return {
        dot: dark ? 'rgba(125, 211, 252, 0.34)' : 'rgba(11, 37, 69, 0.2)',
        line: dark ? 'rgba(125, 211, 252, 0.13)' : 'rgba(11, 37, 69, 0.08)',
        active: dark ? 'rgba(125, 211, 252, 0.3)' : 'rgba(3, 105, 161, 0.2)',
      }
    }

    function tick() {
      if (!ctx || width <= 0 || height <= 0) return
      ctx.clearRect(0, 0, width, height)
      const colors = readColor()

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0.02 || n.x > 0.98) n.vx *= -1
        if (n.y < 0.04 || n.y > 0.96) n.vy *= -1
      }

      const maxDist = 148
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        const ax = a.x * width
        const ay = a.y * height

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const bx = b.x * width
          const by = b.y * height
          const dist = Math.hypot(ax - bx, ay - by)
          if (dist < maxDist) {
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.strokeStyle = colors.line
            ctx.lineWidth = 1
            ctx.globalAlpha = 1 - dist / maxDist
            ctx.stroke()
          }
        }

        const pd = Math.hypot(ax - pointer.x, ay - pointer.y)
        if (pd < 180) {
          ctx.beginPath()
          ctx.moveTo(ax, ay)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.strokeStyle = colors.active
          ctx.lineWidth = 1
          ctx.globalAlpha = (1 - pd / 180) * 0.9
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.arc(ax, ay, 2, 0, Math.PI * 2)
        ctx.fillStyle = colors.dot
        ctx.globalAlpha = 1
        ctx.fill()
      }

      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(tick)
    }

    function onMove(event: PointerEvent) {
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }

    function onLeave() {
      pointer.x = -999
      pointer.y = -999
    }

    resize()
    window.addEventListener('resize', resize)
    const hero = canvas.parentElement
    hero?.addEventListener('pointermove', onMove)
    hero?.addEventListener('pointerleave', onLeave)
    animationId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      hero?.removeEventListener('pointermove', onMove)
      hero?.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-network-canvas" aria-hidden="true" />
}
