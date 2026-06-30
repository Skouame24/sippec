'use client'

import { useRef, useEffect, ReactNode } from 'react'
import { motion, useInView, useAnimationControls } from 'framer-motion'

interface DrawIconProps {
  children: ReactNode
  duration?: number
  delay?: number
  className?: string
}

/**
 * Wrap any SVG element to animate its stroke paths from 0 to full length
 * when the element enters the viewport.
 * The SVG must have `stroke` set and `fill="none"` on its paths.
 */
export default function DrawIcon({ children, duration = 1.2, delay = 0, className = '' }: DrawIconProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-5% 0px' })
  const controls = useAnimationControls()

  useEffect(() => {
    if (isInView) {
      controls.start('visible')
    }
  }, [isInView, controls])

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1, delayChildren: delay },
        },
      }}
    >
      <motion.div
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            opacity: 1,
            transition: { duration: 0.3 },
          },
        }}
        style={{
          // The SVG paths inside will be targeted via CSS
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
