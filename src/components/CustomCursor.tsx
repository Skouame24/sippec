'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false)
  const [isHidden, setIsHidden] = useState(true)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Dot follows cursor directly
  const dotX = useSpring(mouseX, { stiffness: 2000, damping: 80 })
  const dotY = useSpring(mouseY, { stiffness: 2000, damping: 80 })

  // Ring follows cursor with lag (trailing effect)
  const ringX = useSpring(mouseX, { stiffness: 200, damping: 28 })
  const ringY = useSpring(mouseY, { stiffness: 200, damping: 28 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsHidden(false)
    }

    const handleEnter = () => setIsHidden(false)
    const handleLeave = () => setIsHidden(true)

    const updatePointer = () => {
      const el = document.querySelectorAll('a, button, [data-magnetic], [role="button"]')
      const handleHoverIn = () => setIsPointer(true)
      const handleHoverOut = () => setIsPointer(false)
      el.forEach((e) => {
        e.addEventListener('mouseenter', handleHoverIn)
        e.addEventListener('mouseleave', handleHoverOut)
      })
    }

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseenter', handleEnter)
    document.addEventListener('mouseleave', handleLeave)

    // Re-check pointer targets after a frame for dynamic elements
    const timer = setTimeout(updatePointer, 500)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseenter', handleEnter)
      document.removeEventListener('mouseleave', handleLeave)
      clearTimeout(timer)
    }
  }, [mouseX, mouseY])

  // Only show on non-touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      {/* Outer trailing ring */}
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          top: 0,
          left: 0,
          width: isPointer ? 56 : 36,
          height: isPointer ? 56 : 36,
          border: '1.5px solid rgba(255,255,255,0.85)',
          opacity: isHidden ? 0 : 1,
          transition: 'width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1), opacity 0.3s',
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full bg-brand-cyan"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          top: 0,
          left: 0,
          width: isPointer ? 6 : 4,
          height: isPointer ? 6 : 4,
          opacity: isHidden ? 0 : 1,
          transition: 'width 0.25s, height 0.25s, opacity 0.3s',
        }}
      />
    </>
  )
}
