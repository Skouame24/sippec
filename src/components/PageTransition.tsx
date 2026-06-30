'use client'

import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { usePathname } from 'next/navigation'

const E = [0.76, 0, 0.24, 1] as [number, number, number, number]

const variants: Variants = {
  initial: { 
    clipPath: 'inset(0 0 100% 0)',
    opacity: 0,
  },
  animate: { 
    clipPath: 'inset(0 0 0% 0)',
    opacity: 1,
    transition: {
      clipPath: { duration: 0.65, ease: E },
      opacity: { duration: 0.2 },
    }
  },
  exit: { 
    opacity: 0,
    y: -12,
    transition: { duration: 0.3, ease: E }
  }
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ willChange: 'clip-path, opacity' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
