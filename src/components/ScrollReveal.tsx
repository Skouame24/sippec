'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  yOffset?: number
  className?: string
}

export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.8,
  yOffset = 20,
  className = ''
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: duration,
        ease: [0.16, 1, 0.3, 1], // Soft industrial espresso ease curve
        delay: delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
