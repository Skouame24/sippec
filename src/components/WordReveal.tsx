'use client'

import { useRef, ReactNode } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'

interface WordRevealProps {
  children: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  stagger?: number
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: '110%', rotateX: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: '0%',
    rotateX: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.045,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
}

export default function WordReveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'span',
  stagger = 0.045,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-5% 0px' })

  const words = children.split(' ')

  return (
    <Tag
      ref={ref as any}
      className={`inline ${className}`}
      aria-label={children}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden" style={{ perspective: '600px' }}>
          <motion.span
            className="inline-block"
            custom={i}
            variants={wordVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{ originY: '100%' }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
