'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'

interface RevealImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  delay?: number
  direction?: 'up' | 'left' | 'right'
  onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void
}

const E = [0.76, 0, 0.24, 1] as [number, number, number, number]

export default function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  direction = 'up',
  onError,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-8% 0px' })

  const hiddenClip =
    direction === 'left'
      ? 'inset(0 100% 0 0)'
      : direction === 'right'
      ? 'inset(0 0 0 100%)'
      : 'inset(0 0 100% 0)'

  const maskVariants: Variants = {
    hidden: { clipPath: hiddenClip },
    visible: {
      clipPath: 'inset(0 0 0% 0)',
      transition: { duration: 0.9, delay, ease: E },
    },
  }

  const imgVariants: Variants = {
    hidden: { scale: 1.1 },
    visible: {
      scale: 1,
      transition: { duration: 1.1, delay, ease: E },
    },
  }

  return (
    <motion.div
      ref={ref}
      className={`overflow-hidden ${className}`}
      variants={maskVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      style={{ willChange: 'clip-path' }}
    >
      <motion.img
        src={src}
        alt={alt}
        className={imgClassName}
        variants={imgVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        style={{ willChange: 'transform' }}
        onError={onError}
      />
    </motion.div>
  )
}
