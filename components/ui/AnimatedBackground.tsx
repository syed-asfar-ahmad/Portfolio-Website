'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

type Particle = { x: number; y: number; vx: number; vy: number; r: number }

export default function AnimatedBackground() {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -9999, y: -9999 }
    let particles: Particle[] = []
    let w = 0
    let h = 0
    let raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = root.clientWidth
      h = root.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(85, Math.floor((w * h) / 16000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
      }))
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    const LINK = 130
    const MOUSE_LINK = 170

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (!reduceMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1

          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 120 * 120 && d2 > 0.01) {
            const d = Math.sqrt(d2)
            const force = (120 - d) / 120
            p.x += (dx / d) * force * 1.6
            p.y += (dy / d) * force * 1.6
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0,171,251,0.75)'
        ctx.shadowColor = 'rgba(0,171,251,0.8)'
        ctx.shadowBlur = 8
        ctx.fill()
        ctx.shadowBlur = 0

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0,171,251,${(1 - dist / LINK) * 0.22})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }

        const mdx = p.x - mouse.x
        const mdy = p.y - mouse.y
        const md = Math.sqrt(mdx * mdx + mdy * mdy)
        if (md < MOUSE_LINK) {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(69,200,255,${(1 - md / MOUSE_LINK) * 0.45})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw)
    }

    resize()
    draw()

    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion) draw()
    })
    ro.observe(root)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {/* base tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00ABFB]/8 via-transparent to-[#00ABFB]/6 dark:from-[#00ABFB]/12 dark:to-[#00ABFB]/8" />

      {/* aurora blobs */}
      <motion.div
        className="absolute -left-[15%] -top-[12%] h-[60%] w-[60%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,171,251,0.34), rgba(0,171,251,0.03) 68%, transparent 78%)',
        }}
        animate={{ x: [0, 120, 40, 0], y: [0, 60, 120, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-[18%] top-[18%] h-[55%] w-[55%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(69,200,255,0.26), rgba(69,200,255,0.02) 70%, transparent 80%)',
        }}
        animate={{ x: [0, -110, -30, 0], y: [0, 80, -40, 0], scale: [1, 0.92, 1.12, 1] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-25%] left-[25%] h-[55%] w-[50%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(130,100,255,0.16), rgba(130,100,255,0.02) 68%, transparent 78%)',
        }}
        animate={{ x: [0, 90, -60, 0], y: [0, -50, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* interactive particle network */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.08)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.35)_100%)]" />

      {/* soft fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-black" />
    </div>
  )
}