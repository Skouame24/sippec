'use client'

import Link from 'next/link'
import { ArrowRight, Volume2, VolumeX } from 'lucide-react'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function UniversSection() {
  const peintureVideoRef = useRef<HTMLVideoElement>(null)
  const plasturgieVideoRef = useRef<HTMLVideoElement>(null)

  const [peinturePlaying, setPeinturePlaying] = useState(false)
  const [peintureMuted, setPeintureMuted] = useState(true)

  const [plasturgiePlaying, setPlasturgiePlaying] = useState(false)
  const [plasturgieMuted, setPlasturgieMuted] = useState(true)

  // Hover triggers for silent, looping preview
  const handleMouseEnter = (ref: React.RefObject<HTMLVideoElement | null>, stateSetter: (v: boolean) => void) => {
    if (ref.current) {
      ref.current.play().then(() => {
        stateSetter(true)
      }).catch(() => {})
    }
  }

  const handleMouseLeave = (ref: React.RefObject<HTMLVideoElement | null>, stateSetter: (v: boolean) => void) => {
    if (ref.current) {
      ref.current.pause()
      stateSetter(false)
    }
  }

  const toggleMute = (
    e: React.MouseEvent, 
    ref: React.RefObject<HTMLVideoElement | null>, 
    mutedState: boolean, 
    muteSetter: (v: boolean) => void
  ) => {
    e.preventDefault()
    e.stopPropagation()
    if (ref.current) {
      ref.current.muted = !mutedState
      muteSetter(!mutedState)
    }
  }

  return (
    <section id="univers" className="relative py-28 bg-brand-dark-navy text-white bg-dot-grid-white overflow-hidden border-b border-white/10">
      
      {/* Decorative vertical blueprint lines */}
      <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-white/5 pointer-events-none hidden md:block" />
      <div className="absolute top-0 bottom-0 left-[60%] w-[1px] bg-white/5 pointer-events-none hidden md:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-12 gap-8 mb-20 items-end"
        >
          <div className="md:col-span-8">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
              UNITÉS DE FABRICATION
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide uppercase leading-none">
              DEUX EXPERTISES <br />
              <span className="text-outline-white">POUR UN MÊME COEUR DE VILLE</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:text-right hidden md:block">
            <div className="inline-block border-l-2 border-brand-cyan pl-6 text-left">
              <span className="font-condensed text-[10px] tracking-widest text-brand-steel block uppercase">NORMES ISO</span>
              <span className="font-sans text-xs text-brand-concrete font-medium uppercase tracking-wide">QUALITÉ CERTIFIÉE SOUS CONTRÔLE</span>
            </div>
          </div>
        </motion.div>

        {/* 
          Symmetrical Grid Layout (50% / 50% split):
          - Equal importance given to both divisions.
          - Perfectly aligned horizontally, clean and balanced corporate structure.
        */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          
          {/* ── 01. DIVISION PEINTURE (peinture-deo.mp4) ────────────────────── */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => handleMouseEnter(peintureVideoRef, setPeinturePlaying)}
            onMouseLeave={() => handleMouseLeave(peintureVideoRef, setPeinturePlaying)}
            className="flex flex-col justify-between group relative bg-brand-dark-navy border border-white/10 p-8 md:p-12 hover:border-brand-cyan transition-colors duration-500"
          >
            {/* Outline giant number */}
            <motion.div 
              className="absolute -top-10 right-6 font-display text-[150px] md:text-[200px] text-outline-white select-none opacity-20 pointer-events-none leading-none"
              whileHover={{ y: -5, opacity: 0.25 }}
              transition={{ duration: 0.3 }}
            >
              01
            </motion.div>

            <div>
              <span className="font-condensed text-[10px] font-bold tracking-widest text-brand-cyan uppercase block mb-2 animate-pulse">
                DONNER UNE ÂME À VOS MURS
              </span>
              <h3 className="font-display text-3.5xl md:text-5xl tracking-wide text-brand-concrete mb-6 uppercase">
                PEINTURE & NUANCES DU PAYS
              </h3>
              <p className="font-sans text-brand-concrete/75 text-sm leading-relaxed mb-8">
                Une gamme de formulations de haute technicité conçue pour la protection et l'embellissement des surfaces intérieures et extérieures. De la peinture vinylique aux revêtements anticorrosion industriels.
              </p>

              {/* Tag system */}
              <div className="flex flex-wrap gap-2.5 mb-10">
                {['Enduits extérieurs', 'Peintures Glycéro & Vinyliques', 'Revêtement Anticorrosion', 'Nuancier Palette Pro'].map((p) => (
                  <span 
                    key={p} 
                    className="font-condensed text-[10px] uppercase tracking-widest border border-white/10 bg-white/5 text-brand-concrete px-3.5 py-1.5 font-bold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Video Player Frame with uniform aspect ratio aspect-[16/9] */}
            <div className="relative aspect-[16/9] overflow-hidden bg-brand-dark-navy/60 border border-white/5 mb-8">
              <video
                ref={peintureVideoRef}
                src="/peinture-deo.mp4"
                loop
                muted={peintureMuted}
                playsInline
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-101"
              />
              
              <div className="absolute inset-0 bg-brand-cyan/5 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              {/* Dynamic Sound Action Buttons */}
              <div className="absolute bottom-4 right-4 flex gap-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={(e) => toggleMute(e, peintureVideoRef, peintureMuted, setPeintureMuted)}
                  className="bg-brand-ink/90 hover:bg-brand-cyan text-white p-2 border border-white/10 cursor-pointer"
                  title={peintureMuted ? 'Activer le son' : 'Couper le son'}
                >
                  {peintureMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 animate-pulse" />}
                </button>
              </div>

              {/* Status bar */}
              <div className="absolute top-4 left-4 bg-brand-ink/90 border-l border-brand-cyan px-3 py-1 text-[9px] font-condensed tracking-widest uppercase">
                {peinturePlaying ? 'APERÇU DE LA DIVISION EN LECTURE' : 'SURVOLEZ POUR VISIONNER'}
              </div>
            </div>

            <Link 
              href="/catalogue?categorie=peinture"
              className="inline-flex items-center justify-between w-full border border-white/10 hover:border-brand-cyan px-6 py-4 font-condensed font-black uppercase tracking-widest text-xs transition-colors hover:bg-brand-cyan hover:text-white"
            >
              <span>Accéder à la division peinture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* ── 02. DIVISION PLASTURGIE (pvc.mp4) ───────────────────────────── */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            onMouseEnter={() => handleMouseEnter(plasturgieVideoRef, setPlasturgiePlaying)}
            onMouseLeave={() => handleMouseLeave(plasturgieVideoRef, setPlasturgiePlaying)}
            className="flex flex-col justify-between group relative bg-brand-dark-navy border border-white/10 p-8 md:p-12 hover:border-brand-cyan transition-colors duration-500"
          >
            {/* Outline giant number */}
            <motion.div 
              className="absolute -top-10 right-6 font-display text-[150px] md:text-[200px] text-outline-white select-none opacity-20 pointer-events-none leading-none"
              whileHover={{ y: -5, opacity: 0.25 }}
              transition={{ duration: 0.3 }}
            >
              02
            </motion.div>

            <div>
              <span className="font-condensed text-[10px] font-bold tracking-widest text-brand-cyan uppercase block mb-2 animate-pulse">
                AMENER LA VIE ET L'EAU PURE
              </span>
              <h3 className="font-display text-3.5xl md:text-5xl tracking-wide text-brand-concrete mb-6 uppercase">
                PLASTURGIE & HYDRAULIQUE
              </h3>
              <p className="font-sans text-brand-concrete/75 text-sm leading-relaxed mb-8">
                Composants extrudés haute densité pour la gestion et le stockage des fluides. Conduites PVC/PE destinées à l'irrigation, l'assainissement public et l'adduction d'eau potable.
              </p>

              {/* Tag system */}
              <div className="flex flex-wrap gap-2.5 mb-10">
                {['Tubes PVC Assainissement', 'Tubes PE Pression', 'Cuves de Stockage (200L-5000L)', 'Raccords & Vannes'].map((p) => (
                  <span 
                    key={p} 
                    className="font-condensed text-[10px] uppercase tracking-widest border border-white/10 bg-white/5 text-brand-concrete px-3.5 py-1.5 font-bold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Video Player Frame with uniform aspect ratio aspect-[16/9] */}
            <div className="relative aspect-[16/9] overflow-hidden bg-brand-dark-navy/60 border border-white/5 mb-8">
              <video
                ref={plasturgieVideoRef}
                src="/pvc.mp4"
                loop
                muted={plasturgieMuted}
                playsInline
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-101"
              />
              
              <div className="absolute inset-0 bg-brand-cyan/5 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              {/* Dynamic Sound Action Buttons */}
              <div className="absolute bottom-4 right-4 flex gap-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={(e) => toggleMute(e, plasturgieVideoRef, plasturgieMuted, setPlasturgieMuted)}
                  className="bg-brand-ink/90 hover:bg-brand-cyan text-white p-2 border border-white/10 cursor-pointer"
                  title={plasturgieMuted ? 'Activer le son' : 'Couper le son'}
                >
                  {plasturgieMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 animate-pulse" />}
                </button>
              </div>

              {/* Status bar */}
              <div className="absolute top-4 left-4 bg-brand-ink/90 border-l border-brand-cyan px-3 py-1 text-[9px] font-condensed tracking-widest uppercase">
                {plasturgiePlaying ? 'APERÇU DE LA DIVISION EN LECTURE' : 'SURVOLEZ POUR VISIONNER'}
              </div>
            </div>

            <Link 
              href="/catalogue?categorie=plasturgie"
              className="inline-flex items-center justify-between w-full border border-white/10 hover:border-brand-cyan px-6 py-4 font-condensed font-black uppercase tracking-widest text-xs transition-colors hover:bg-brand-cyan hover:text-white"
            >
              <span>Accéder à la division plasturgie</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
