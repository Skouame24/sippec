'use client'

import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring as useSpringFM } from 'framer-motion'
import AnimatedCounter from '@/components/AnimatedCounter'

// ── Split-screen Hero: deux univers, une marque ───────────────────────────

const PEINTURE = {
  bg: '/slide-royal-hero.jpg',
  accent: '#E8521A',       // brand-orange
  accentClass: 'bg-brand-orange',
  borderClass: 'border-brand-orange',
  textClass: 'text-brand-orange',
  label: 'DIVISION PEINTURE',
  title: 'Peintures Royal\nChampion & Graffiato',
  sub: 'Décoration intérieure, façades haute durabilité, anticorrosion industriel.',
  tags: ['Royal©', 'Champion©', 'Graffiato©', 'ISO 9001'],
  cta: { label: 'Explorer la gamme Peinture', href: '/catalogue?categorie=peinture' },
}

const PLASTURGIE = {
  bg: '/slide-gouassou-hero-2.jpg',
  accent: '#005081',       // brand-blue
  accentClass: 'bg-brand-blue',
  borderClass: 'border-brand-cyan',
  textClass: 'text-brand-cyan',
  label: 'DIVISION PLASTURGIE',
  title: 'Tubes PVC/PE\n& Cuves de stockage',
  sub: 'Réseaux d\'eau potable, assainissement, stockage certifié ACS Eurofins.',
  tags: ['Tubes PVC', 'Tubes PE', 'Cuves Roto', 'ACS Eurofins'],
  cta: { label: 'Explorer la gamme Plasturgie', href: '/catalogue?categorie=plasturgie' },
}

function DivisionPanel({
  side,
  data,
  hovered,
  onHover,
  onLeave,
}: {
  side: 'left' | 'right'
  data: typeof PEINTURE
  hovered: 'left' | 'right' | null
  onHover: () => void
  onLeave: () => void
}) {
  const isActive = hovered === side
  const isOtherActive = hovered !== null && hovered !== side

  return (
    <motion.div
      className="relative flex flex-col justify-end overflow-hidden cursor-pointer"
      animate={{
        flexGrow: isActive ? 1.55 : isOtherActive ? 0.45 : 1,
      }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Background image */}
      <motion.img
        src={data.bg}
        alt={data.label}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: isActive ? 1.04 : 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Gradient overlay — stronger on the bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 pointer-events-none" />

      {/* Side accent border */}
      <motion.div
        className={`absolute top-0 bottom-0 ${side === 'left' ? 'right-0' : 'left-0'} w-1 ${data.accentClass}`}
        animate={{ opacity: isActive ? 1 : 0.3 }}
        transition={{ duration: 0.4 }}
      />

      {/* Content */}
      <div className="relative z-10 p-8 md:p-12 lg:p-14 pb-12">

        {/* Division label */}
        <motion.span
          className={`font-condensed text-[10px] font-black tracking-widest uppercase block mb-3 ${data.textClass}`}
          animate={{ opacity: isOtherActive ? 0.5 : 1 }}
          transition={{ duration: 0.3 }}
        >
          {data.label}
        </motion.span>

        {/* Title */}
        <motion.h2
          className="font-display text-4xl md:text-5xl lg:text-6xl text-white uppercase leading-none mb-4 tracking-tight"
          animate={{
            opacity: isOtherActive ? 0.4 : 1,
            y: isActive ? -4 : 0,
          }}
          transition={{ duration: 0.4 }}
        >
          {data.title.split('\n').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </motion.h2>

        {/* Description — visible only when active */}
        <motion.p
          className="font-sans text-white/80 text-sm leading-relaxed mb-6 max-w-sm"
          animate={{
            opacity: isActive ? 1 : 0,
            height: isActive ? 'auto' : 0,
            marginBottom: isActive ? '1.5rem' : 0,
          }}
          transition={{ duration: 0.35, delay: isActive ? 0.1 : 0 }}
          style={{ overflow: 'hidden' }}
        >
          {data.sub}
        </motion.p>

        {/* Product tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-6"
          animate={{ opacity: isOtherActive ? 0.3 : 1 }}
          transition={{ duration: 0.3 }}
        >
          {data.tags.map(tag => (
            <span
              key={tag}
              className={`font-condensed text-[9px] font-black tracking-widest uppercase border px-2.5 py-1 text-white/90 ${data.borderClass}`}
              style={{ borderColor: isActive ? data.accent : 'rgba(255,255,255,0.2)' }}
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* CTA — visible only when active */}
        <motion.div
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 12,
          }}
          transition={{ duration: 0.35, delay: isActive ? 0.15 : 0 }}
        >
          <Link
            href={data.cta.href}
            className="inline-flex items-center gap-3 text-white font-sans text-xs font-semibold px-6 py-3 transition-all duration-300 group"
            style={{ backgroundColor: data.accent }}
          >
            {data.cta.label}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

      </div>
    </motion.div>
  )
}

export default function Hero() {
  const [hovered, setHovered] = useState<'left' | 'right' | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef as React.RefObject<HTMLElement>,
    offset: ['start start', 'end start'],
  })
  const overlayY = useSpringFM(useTransform(scrollYProgress, [0, 1], ['0%', '15%']), { stiffness: 80, damping: 20 })

  return (
    <section ref={sectionRef} className="relative flex flex-col overflow-hidden border-b border-white/10 bg-brand-ink" style={{ minHeight: '100svh' }}>

      {/* ── SPLIT SCREEN ───────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row flex-1 pt-16">
        <DivisionPanel side="left"  data={PEINTURE}   hovered={hovered} onHover={() => setHovered('left')}  onLeave={() => setHovered(null)} />
        <DivisionPanel side="right" data={PLASTURGIE}  hovered={hovered} onHover={() => setHovered('right')} onLeave={() => setHovered(null)} />
      </div>

      {/* ── CENTER BRIDGE — floats over the split line ─────────────────────── */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20"
        style={{ y: overlayY }}
      >
        {/* SIPPEC wordmark bridge */}
        <motion.div
          className="pointer-events-auto flex flex-col items-center"
          animate={{ opacity: hovered ? 0 : 1, scale: hovered ? 0.92 : 1 }}
          transition={{ duration: 0.35 }}
        >
          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-6 shadow-2xl flex flex-col items-center gap-3">
            <img src="/logo.svg" alt="SIPPEC" className="h-10 w-auto brightness-0 invert" />
            <div className="w-8 h-px bg-white/30" />
            <span className="font-condensed text-[9px] tracking-[0.3em] text-white/60 uppercase font-bold">
              Fabricant ivoirien · Depuis 2011
            </span>
          </div>

          {/* Vertical hint arrows */}
          <div className="flex items-center gap-3 mt-4">
            <motion.span
              className="font-condensed text-[8px] tracking-widest text-white/50 uppercase"
              animate={{ x: [-4, 0, -4] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ← Peinture
            </motion.span>
            <span className="w-px h-3 bg-white/20" />
            <motion.span
              className="font-condensed text-[8px] tracking-widest text-white/50 uppercase"
              animate={{ x: [4, 0, 4] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              Plasturgie →
            </motion.span>
          </div>
        </motion.div>
      </motion.div>

      {/* ── STATS BAR — pinned at the very bottom ──────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative z-30 bg-brand-ink/90 backdrop-blur-sm border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-0 divide-x divide-white/10">

            {/* Stats */}
            {[
              { value: 15, suffix: ' Ans', label: 'De confiance' },
              { value: 200, suffix: '+', label: 'Produits' },
              { value: 14, suffix: ' Villes', label: 'Couvertes en CI' },
              { value: 9, suffix: ' Pays', label: 'Export UEMOA' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center justify-center py-5 px-4">
                <div className="font-display text-2xl md:text-3xl text-white leading-none flex items-baseline">
                  <AnimatedCounter target={s.value} />
                  <span className="text-brand-cyan ml-0.5 text-lg">{s.suffix}</span>
                </div>
                <div className="font-sans text-[9px] font-bold text-white/40 uppercase tracking-widest mt-0.5">{s.label}</div>
              </div>
            ))}

            {/* Phone CTA */}
            <a
              href="tel:+2252721754700"
              className="flex flex-col items-center justify-center py-5 px-4 col-span-2 md:col-span-1 bg-brand-orange/10 hover:bg-brand-orange/20 transition-colors group"
            >
              <div className="flex items-center gap-2 mb-0.5">
                <Phone className="w-3.5 h-3.5 text-brand-orange" />
                <span className="font-display text-base text-white tracking-wider">+225 27 21 75 47</span>
              </div>
              <span className="font-sans text-[9px] font-bold text-white/40 uppercase tracking-widest">Contact direct</span>
            </a>

          </div>
        </div>
      </motion.div>

    </section>
  )
}
