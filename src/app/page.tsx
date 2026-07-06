'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function IntroPage() {
  const [hovered, setHovered] = useState<'peinture' | 'plasturgie' | null>(null)

  return (
    <main className="h-screen w-screen overflow-hidden flex flex-col md:flex-row bg-[#051124] relative">
      {/* Top Bar with Logo & Info */}
      <div className="absolute top-0 left-0 right-0 z-30 p-6 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
        <div className="pointer-events-auto">
          <img src="/logo.svg" alt="SIPPEC" className="h-10 w-auto brightness-0 invert" />
        </div>
        <div className="pointer-events-auto hidden md:flex items-center gap-6">
          <Link href="/a-propos" className="text-white/80 hover:text-white font-sans text-xs tracking-wider uppercase font-semibold transition-colors">
            Présentation
          </Link>
          <Link href="/contact" className="text-white/80 hover:text-white font-sans text-xs tracking-wider uppercase font-semibold transition-colors">
            Contact
          </Link>
        </div>
      </div>

      {/* PEINTURE SIDE */}
      <motion.div
        className="relative flex flex-col justify-end p-8 md:p-16 h-1/2 md:h-full overflow-hidden group cursor-pointer border-b md:border-b-0 md:border-r border-white/10"
        animate={{
          flexGrow: hovered === 'peinture' ? 1.55 : hovered === 'plasturgie' ? 0.45 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHovered('peinture')}
        onMouseLeave={() => setHovered(null)}
      >
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          src="/peinture-deo.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
        />
        {/* Soft overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

        {/* Highlight border */}
        <div className="absolute top-0 bottom-0 right-0 w-1 bg-brand-orange/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block" />

        {/* Content */}
        <div className="relative z-10 max-w-md">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
            DIVISION PEINTURE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white uppercase leading-none mb-4">
            Peintures Royal,<br />Champion & Graffiato
          </h2>
          <p className="font-sans text-white/70 text-xs sm:text-sm leading-relaxed mb-8 max-w-sm">
            Solutions de décoration intérieure, protection de façades haute durabilité et revêtements industriels formulés pour les climats tropicaux.
          </p>
          <div className="pt-2">
            <Link
              href="/peintures"
              className="inline-flex items-center gap-3 bg-brand-orange text-white font-sans text-xs font-semibold px-6 py-3.5 shadow-lg shadow-brand-orange/20 transition-all duration-300 group-hover:bg-white group-hover:text-brand-ink"
            >
              <span>Découvrir l'espace Peinture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* PLASTURGIE SIDE */}
      <motion.div
        className="relative flex flex-col justify-end p-8 md:p-16 h-1/2 md:h-full overflow-hidden group cursor-pointer"
        animate={{
          flexGrow: hovered === 'plasturgie' ? 1.55 : hovered === 'peinture' ? 0.45 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHovered('plasturgie')}
        onMouseLeave={() => setHovered(null)}
      >
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          src="/pvc.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
        />
        {/* Soft overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

        {/* Highlight border */}
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-brand-cyan/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block" />

        {/* Content */}
        <div className="relative z-10 max-w-md">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
            DIVISION PLASTURGIE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white uppercase leading-none mb-4">
            Tubes PVC / PE &<br />Cuves de Stockage
          </h2>
          <p className="font-sans text-white/70 text-xs sm:text-sm leading-relaxed mb-8 max-w-sm">
            Systèmes de canalisations certifiés NF/ISO pour l'adduction d'eau potable, l'irrigation, l'assainissement et les réservoirs rotomoulés.
          </p>
          <div className="pt-2">
            <Link
              href="/plasturgie"
              className="inline-flex items-center gap-3 bg-brand-cyan text-white font-sans text-xs font-semibold px-6 py-3.5 shadow-lg shadow-brand-cyan/20 transition-all duration-300 group-hover:bg-white group-hover:text-brand-ink"
            >
              <span>Découvrir l'espace Plasturgie</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Footer Info */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-6 flex flex-col md:flex-row justify-between items-center text-[10px] font-sans text-white/40 tracking-wider pointer-events-none gap-2">
        <div className="uppercase">
          Société Industrielle de Produits Plastiques et Chimiques
        </div>
        <div className="flex gap-4 pointer-events-auto">
          <span>© 2026 SIPPEC. Tous droits réservés.</span>
        </div>
      </div>
    </main>
  )
}
