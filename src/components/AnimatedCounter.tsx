'use client'

import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  target: number
  duration?: number
}

export default function AnimatedCounter({ target, duration = 1500 }: AnimatedCounterProps) {
  const [count, setCount] = useState(target)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    setCount(0)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        let startTime: number | null = null

        const step = (timestamp: number) => {
          if (!startTime) startTime = timestamp
          const progress = Math.min((timestamp - startTime) / duration, 1)
          setCount(Math.floor(progress * target))

          if (progress < 1) {
            requestAnimationFrame(step)
          } else {
            setCount(target)
          }
        }

        requestAnimationFrame(step)
        observer.disconnect()
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={ref}>{count}</span>
}
