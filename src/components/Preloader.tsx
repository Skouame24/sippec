'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    // Check if user has already visited in this session to prevent repeating the intro loader
    const hasVisited = sessionStorage.getItem('sippec_visited')
    if (hasVisited) {
      setShow(false)
      return
    }

    const timer = setTimeout(() => {
      setShow(false)
      sessionStorage.setItem('sippec_visited', 'true')
    }, 1800) // Soft, 1.8 second presentation time

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            transition: { duration: 0.6, ease: "easeInOut" } 
          }}
          className="fixed inset-0 z-[9999] bg-[#fdfdfd] flex items-center justify-center select-none"
        >
          <div className="flex flex-col items-center">
            
            {/* Soft pulsing logo */}
            <motion.div
              animate={{ 
                opacity: [0.4, 1, 0.4]
              }}
              transition={{ 
                duration: 1.8, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mb-8"
            >
              <img 
                src="/logo.svg" 
                alt="SIPPEC" 
                className="h-9 w-auto object-contain" 
              />
            </motion.div>

            {/* Soft, thin loading line */}
            <div className="w-36 h-[1.5px] bg-brand-light-gray/70 relative overflow-hidden">
              <motion.div 
                initial={{ left: '-100%' }}
                animate={{ left: '100%' }}
                transition={{ 
                  duration: 1.6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute inset-y-0 w-1/3 bg-brand-blue"
              />
            </div>

            {/* Spaced clean text */}
            <span className="font-sans text-[9px] text-brand-steel/60 tracking-widest uppercase mt-4">
              Préparation de votre visite
            </span>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
