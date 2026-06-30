'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring as useSpringFM } from 'framer-motion'
import Magnetic from '@/components/Magnetic'
import TiltCard from '@/components/TiltCard'
import AuroraBackground from '@/components/AuroraBackground'

const slides = [
  { url: '/slide-royal-hero.jpg', label: 'PEINTURES PREMIUM ROYAL©' },
  { url: '/slide-gouassou hero 2.jpg', label: 'SOLUTIONS PLASTURGIE COGELEC©' },
  { url: '/slide-champion hero.jpg', label: 'FINITIONS DE CHANTIER CHAMPION©' }
]

export default function Hero() {
  const [stats, setStats] = useState({ years: 0, products: 0, clients: 0 })
  const [currentSlide, setCurrentSlide] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll-driven depth parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef as React.RefObject<HTMLElement>,
    offset: ['start start', 'end start'],
  })
  const bgY = useSpringFM(useTransform(scrollYProgress, [0, 1], ['0%', '18%']), { stiffness: 80, damping: 20 })
  const textY = useSpringFM(useTransform(scrollYProgress, [0, 1], ['0%', '8%']), { stiffness: 80, damping: 20 })
  const stampY = useSpringFM(useTransform(scrollYProgress, [0, 1], ['0%', '-10%']), { stiffness: 80, damping: 20 })

  // Carousel timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000) // Change image every 6 seconds
    return () => clearInterval(slideTimer)
  }, [])

  // Stats count animation
  useEffect(() => {
    const duration = 1200 // ms
    const steps = 60
    const stepTime = duration / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      setStats({
        years: Math.min(Math.floor((15 / steps) * currentStep), 15),
        products: Math.min(Math.floor((200 / steps) * currentStep), 200),
        clients: Math.min(Math.floor((5000 / steps) * currentStep), 5000)
      })

      if (currentStep >= steps) clearInterval(timer)
    }, stepTime)

    return () => clearInterval(timer)
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden border-b border-brand-light-gray/60 bg-brand-concrete">

      {/* Aurora ambient background */}
      <AuroraBackground className="z-0" />

      {/* ── 1. SOFT FULL-BLEED BACKGROUND SLIDER (PARALLAX LAYER 0) ──────── */}
      <motion.div className="absolute inset-0 w-full h-full z-[1] bg-brand-concrete" style={{ y: bgY }}>
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${currentSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
          >
            <img
              src={slide.url}
              alt={slide.label}
              className="w-full h-full object-cover transition-transform duration-[6000ms]"
              style={{
                transform: currentSlide === idx ? 'scale(1)' : 'scale(1.05)',
                objectPosition: 'right center'
              }}
            />
            {/* Soft, light concrete overlay that washes out the photos to act as soft backgrounds */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-concrete via-brand-concrete/75 to-brand-concrete/15 pointer-events-none" />
          </div>
        ))}
      </motion.div>

      {/* Blueprint design lines — Parallax Layer 1 */}
      <div className="absolute top-0 bottom-0 left-[12%] w-[1px] bg-brand-light-gray/20 pointer-events-none hidden md:block z-[2]" />
      <div className="absolute top-0 bottom-0 left-[48%] w-[1px] bg-brand-light-gray/20 pointer-events-none hidden md:block z-[2]" />
      <div className="absolute inset-0 bg-dot-grid opacity-[0.04] z-[2] pointer-events-none" />

      {/* ── 2. FOREGROUND CONTENT — Parallax Layer 2 ──────────────────────── */}
      <motion.div style={{ y: textY }} className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full text-brand-ink">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Left Column - Softer Typographic Balance */}
          <div className="lg:col-span-8 flex flex-col items-start">

            {/* Identity Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 border border-brand-light-gray bg-white/95 px-3.5 py-1 mb-6 shadow-sm"
            >
              <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-pulse" />
              <span className="font-sans text-[10px] font-bold tracking-widest text-brand-blue uppercase">
                FABRICATION LOCALE DE HAUTE PRÉCISION
              </span>
            </motion.div>

            {/* Headline with smooth line-by-line slide-up */}
            <h1 className="font-display text-[54px] sm:text-[68px] md:text-[84px] lg:text-[90px] leading-[0.95] text-brand-ink uppercase tracking-tight mb-6 overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                L'ÉMOTION DES
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block text-brand-cyan font-normal"
              >
                PREMIERS FOYERS.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                LA SÉCURITÉ DE VOS VIES.
              </motion.span>
            </h1>

            {/* Slogan details box */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex gap-4 border-l-[3px] border-brand-cyan pl-6 mb-10 max-w-xl bg-brand-concrete/30 backdrop-blur-[2px] py-1"
            >
              <p className="font-sans text-brand-steel text-sm sm:text-[15px] leading-relaxed">
                Chaque couche de peinture raconte l'histoire d'un nouveau départ. Chaque conduite PVC achemine la vie et la pureté au cœur des foyers. Depuis 15 ans, nous fabriquons les solutions de peinture et de plasturgie qui abritent vos chantiers et protègent vos familles.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Magnetic strength={0.3}>
                <Link
                  href="/catalogue"
                  className="group flex items-center justify-between sm:justify-center gap-6 bg-brand-blue text-white font-sans text-xs font-semibold px-7 py-3.5 hover:bg-brand-cyan transition-colors duration-300 shadow-sm border border-brand-blue hover:border-brand-cyan"
                >
                  Découvrir la gamme
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.25}>
                <Link
                  href="/contact"
                  className="flex items-center justify-between sm:justify-center gap-6 border border-brand-light-gray bg-white/80 hover:bg-white text-brand-ink font-sans text-xs font-semibold px-7 py-3.5 transition-colors duration-300"
                >
                  Faire un devis gratuit
                </Link>
              </Magnetic>
            </motion.div>

          </div>

          {/* Right Column - Floating Active Tag Stamp — Parallax Layer 3 (counter-scroll) */}
          <div className="lg:col-span-4 justify-end hidden lg:flex">
            <motion.div style={{ y: stampY }}>
              <TiltCard intensity={10} className="w-full max-w-[280px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -6, 0]
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.4 },
                    scale: { duration: 0.6, delay: 0.4 },
                    y: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  className="bg-white/95 border border-brand-light-gray p-6 shadow-xl relative backdrop-blur-sm"
                >
                  <div className="absolute top-0 right-0 w-2 h-2 bg-brand-cyan" />
                  <span className="font-sans text-[8px] tracking-widest text-brand-steel block uppercase mb-1 font-bold">
                    MATÉRIAU EN PRÉSENTATION
                  </span>
                  <span className="font-display text-lg tracking-wider block uppercase leading-tight text-brand-blue mb-2">
                    {slides[currentSlide].label}
                  </span>
                  <p className="font-sans text-brand-steel text-[10px] leading-relaxed">
                    Produit et contrôlé dans nos laboratoires à Yopougon N'dotré, Abidjan.
                  </p>

                  {/* Slide Counter dots */}
                  <div className="flex gap-1.5 mt-4">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1 transition-all ${currentSlide === idx ? 'bg-brand-cyan w-6' : 'bg-brand-light-gray w-3'
                          }`}
                      />
                    ))}
                  </div>
                </motion.div>  {/* /stamp inner float */}
              </TiltCard>
            </motion.div>  {/* /stampY parallax */}
          </div>

        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-brand-light-gray/60 mt-16 pt-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: stats.years, suffix: ' Ans', label: "De confiance locale" },
              { value: stats.products, suffix: '+', label: "Solutions de bâtiment" },
              { value: stats.clients, suffix: '+', label: "Chantiers approvisionnés" },
              { value: 2, suffix: ' Pôles', label: "Peinture & Plasturgie" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col border-l border-brand-light-gray/40 pl-6 first:border-l-0">
                <div className="font-display text-4xl md:text-5xl text-brand-blue leading-none mb-1 flex items-baseline">
                  {i === 3 ? (
                    <span className="text-outline">{stat.value}</span>
                  ) : (
                    <span>{stat.value}</span>
                  )}
                  <span className="text-brand-cyan ml-0.5">{stat.suffix}</span>
                </div>
                <div className="font-sans text-[10px] font-bold text-brand-steel uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>  {/* /textY parallax layer */}
    </section>
  )
}
