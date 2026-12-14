'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Ambient() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 45, damping: 20, mass: 1.6 })
  const smoothY = useSpring(y, { stiffness: 45, damping: 20, mass: 1.6 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    x.set(window.innerWidth * 0.5)
    y.set(window.innerHeight * 0.35)
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-background" />

      {/* Cursor-following gold aura */}
      <motion.div
        className="absolute h-[46rem] w-[46rem] rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(233,180,76,0.085) 0%, rgba(233,180,76,0.02) 42%, transparent 68%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Static atmosphere */}
      <div
        className="absolute -top-[34rem] left-1/2 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(233,180,76,0.075) 0%, rgba(233,180,76,0.015) 45%, transparent 66%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute -bottom-[30rem] -right-[20rem] h-[52rem] w-[52rem] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(95,214,171,0.055) 0%, transparent 62%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Fine grid */}
      <div className="absolute inset-0 grid-bg opacity-70" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 80% at 50% 0%, transparent 35%, rgba(8,9,12,0.55) 100%)',
        }}
      />
    </div>
  )
}
