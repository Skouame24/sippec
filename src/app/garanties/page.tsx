'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Leaf, Lightbulb, Play, Pause, Volume2, VolumeX, ArrowRight, CheckCircle, FlaskConical, Award } from 'lucide-react'
import Magnetic from '@/components/Magnetic'
import TiltCard from '@/components/TiltCard'

// Types for custom video player
interface CustomPlayerProps {
  videoSrc: string
  posterSrc: string
  title: string
  subtitle: string
}

function CustomVideoPlayer({ videoSrc, title, subtitle }: CustomPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play().catch(() => {})
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  useEffect(() => {
    const handleTimeUpdate = () => {
      if (videoRef.current) {
        const current = videoRef.current.currentTime
        const total = videoRef.current.duration
        if (total > 0) {
          setProgress((current / total) * 100)
        }
      }
    }

    const vid = videoRef.current
    if (vid) {
      vid.addEventListener('timeupdate', handleTimeUpdate)
    }
    return () => {
      if (vid) {
        vid.removeEventListener('timeupdate', handleTimeUpdate)
      }
    }
  }, [])

  return (
    <div className="relative w-full aspect-video bg-brand-dark-navy border border-white/10 shadow-2xl group overflow-hidden">
      <video
        ref={videoRef}
        src={videoSrc}
        loop
        muted={isMuted}
        playsInline
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
        onClick={togglePlay}
      />
      
      {/* Light mask overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/35 pointer-events-none transition-opacity duration-300" />
      
      {/* Play/Pause state center overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ scale: isPlaying ? 0.9 : 1, opacity: isPlaying ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="w-16 h-16 rounded-full bg-brand-blue/90 hover:bg-brand-cyan text-white flex items-center justify-center shadow-2xl pointer-events-auto cursor-pointer border border-brand-cyan/20 z-20"
          onClick={togglePlay}
        >
          {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5 fill-current" />}
        </motion.div>
      </div>

      {/* Floating details badge */}
      <div className="absolute top-4 left-4 bg-brand-ink/95 border-l border-brand-cyan px-3 py-1.5 text-[9px] text-brand-concrete pointer-events-none hidden sm:block">
        <span className="font-condensed tracking-widest uppercase">{subtitle}</span>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex flex-col gap-3 transition-transform duration-300 z-10">
        
        {/* Progress bar */}
        <div className="w-full h-1 bg-white/20 relative cursor-pointer group-hover:h-1.5 transition-all">
          <div 
            className="absolute top-0 bottom-0 left-0 bg-brand-cyan transition-all duration-100" 
            style={{ width: `${progress}%` }} 
          />
        </div>

        <div className="flex justify-between items-center text-white">
          <div className="text-left">
            <h4 className="font-display text-sm sm:text-base uppercase tracking-wider text-white mb-0.5">{title}</h4>
            <span className="text-[10px] font-mono text-brand-steel">STATUT : DÉMONSTRATEUR INDUSTRIEL</span>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={togglePlay}
              className="bg-white/10 hover:bg-white/20 text-white p-2.5 border border-white/5 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={toggleMute}
              className="bg-white/10 hover:bg-white/20 text-white p-2.5 border border-white/5 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function GarantiesPage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. HERO BANNER: Sleek Industrial Blueprint ─────────────────── */}
      <section className="relative pt-32 pb-20 bg-brand-concrete border-b border-brand-light-gray/60 overflow-hidden">
        <div className="absolute top-0 bottom-0 left-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 right-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3 animate-pulse">
            QUALITÉ INDUSTRIELLE // CERTIFICATIONS
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide uppercase leading-none text-brand-ink mb-6">
            NOS ENGAGEMENTS & <br />
            <span className="text-brand-blue font-normal text-outline">GARANTIES QUALITÉ</span>
          </h1>
          <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed max-w-2xl border-l-2 border-brand-cyan pl-6">
            Découvrez comment la SIPPEC définit les normes d'excellence industrielle à travers ses piliers de durabilité, de qualité rigoureuse et d'innovation technologique continue.
          </p>
        </div>
      </section>

      {/* ── 2. SECTION R&D: Asymmetric Layout with Video Player ────────── */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Block - Text and Stats */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan block uppercase">
                R&D // RECHERCHE & DÉVELOPPEMENT
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-brand-ink uppercase tracking-wide leading-[0.95]">
                UNE TECHNOLOGIE <br />
                <span className="text-brand-blue">D'AVANT-GARDE</span>
              </h2>

              <p className="font-sans text-brand-steel text-sm leading-relaxed">
                Des produits Ivoiriens avec un savoir-faire International. La SIPPEC transforme près de <strong>20 000 tonnes</strong> de matières premières par an avec une offre de produits adaptées aux problématiques de l’industrie de la construction en Afrique de l’Ouest.
              </p>

              <div className="bg-brand-concrete border border-brand-light-gray p-6 relative">
                <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-brand-light-gray/60" />
                <p className="font-sans text-xs text-brand-ink leading-relaxed">
                  Nous avons investi dans des laboratoires modernes avec des techniciens travaillant sans relâche faisant de SIPPEC un avant-gardiste de la priorité qualité dans l’industrie de la construction.
                </p>
              </div>

              {/* Stat callout badge */}
              <div className="flex items-center gap-4 pt-4 border-t border-brand-light-gray">
                <div className="w-12 h-12 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display text-2xl text-brand-ink block leading-none">20 000 TONNES / AN</span>
                  <span className="font-condensed text-[9px] text-brand-steel uppercase tracking-widest font-bold">Capacité annuelle de transformation</span>
                </div>
              </div>
            </div>

            {/* Right Block - Premium Video Player */}
            <div className="lg:col-span-7 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-cyan/30 pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-cyan/30 pointer-events-none" />
              
              <CustomVideoPlayer
                videoSrc="/notre-histoire-video.mp4"
                posterSrc="/placeholder-rectangle-developpemet.png"
                title="Laboratoires R&D Sippec"
                subtitle="DÉMONSTRATION LABORATOIRE D'ESSAIS"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. LES PILIERS: Durabilité, Qualité, Innovation ───────────────── */}
      <section 
        onMouseMove={handleMouseMove}
        className="py-24 bg-brand-concrete border-y border-brand-light-gray relative overflow-hidden"
      >
        {/* Follow spotlight light effect overlay */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10 opacity-40" 
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 168, 230, 0.04) 0%, transparent 80%)`
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          
          <div className="text-center mb-16">
            <span className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan block uppercase mb-2">
              NOS TROIS ENGAGEMENTS FONDAMENTAUX
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-brand-ink uppercase tracking-wide">
              LES ENGAGEMENTS QUALITÉ
            </h2>
            <p className="font-sans text-brand-steel text-xs max-w-md mx-auto mt-2">
              Une charte rigoureuse régissant l'ensemble de nos lignes de production et formulations chimiques.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Pillar 1: Durabilité */}
            <TiltCard intensity={3}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white border border-brand-light-gray p-8 h-full flex flex-col justify-between rounded-bl-[30px] hover:border-brand-orange transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="w-10 h-10 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center mb-6">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl text-brand-ink uppercase tracking-wide mb-4">
                    Durabilité
                  </h3>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">
                    Nous formulons des produits conçus pour durer face aux conditions tropicales extrêmes. Nos conduits plastiques résistent au vieillissement mécanique et nos peintures conservent leur éclat pour limiter le cycle de rénovation et respecter l'environnement.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-brand-light-gray/60 flex items-center justify-between text-[9px] font-condensed tracking-widest text-brand-steel font-bold uppercase">
                  <span>Engagement 01</span>
                  <span className="text-brand-orange">Actif</span>
                </div>
              </motion.div>
            </TiltCard>

            {/* Pillar 2: Qualité */}
            <TiltCard intensity={3}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="bg-white border border-brand-light-gray p-8 h-full flex flex-col justify-between rounded-bl-[30px] hover:border-brand-blue transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="w-10 h-10 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center mb-6">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl text-brand-ink uppercase tracking-wide mb-4">
                    Qualité
                  </h3>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">
                    Nos installations sont certifiées ISO 9001 et NI 8501. Chaque lot de fabrication est soumis à une batterie d'essais en laboratoire (viscosité, étirement, résistance aux UV et pressions hydrostatiques) avant son expédition usine.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-brand-light-gray/60 flex items-center justify-between text-[9px] font-condensed tracking-widest text-brand-steel font-bold uppercase">
                  <span>Engagement 02</span>
                  <span className="text-brand-blue">Certifié ISO</span>
                </div>
              </motion.div>
            </TiltCard>

            {/* Pillar 3: Innovation */}
            <TiltCard intensity={3}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white border border-brand-light-gray p-8 h-full flex flex-col justify-between rounded-bl-[30px] hover:border-brand-cyan transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="w-10 h-10 bg-brand-cyan/10 text-brand-cyan rounded-full flex items-center justify-center mb-6">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl text-brand-ink uppercase tracking-wide mb-4">
                    Innovation
                  </h3>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">
                    À travers nos laboratoires modernes, nous adaptons en permanence nos formulations de polymères et de résines pour répondre aux nouvelles contraintes thermiques et réglementaires du secteur de la construction.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-brand-light-gray/60 flex items-center justify-between text-[9px] font-condensed tracking-widest text-brand-steel font-bold uppercase">
                  <span>Engagement 03</span>
                  <span className="text-brand-cyan">Avant-garde</span>
                </div>
              </motion.div>
            </TiltCard>

          </div>
        </div>
      </section>

      {/* ── 4. BUSINESS UNIT PEINTURE: Deep Blue Background Section ────── */}
      <section className="py-28 bg-[#005081] text-white relative overflow-hidden bg-dot-grid-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
              UNITÉ DE PRODUCTION // FORMULATION
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase text-white leading-none">
              DÉCOUVREZ LA BUSINESS UNIT PEINTURE
            </h2>
            <div className="w-16 h-[2px] bg-brand-cyan mx-auto mt-6 mb-4" />
            <p className="font-sans text-white/80 text-sm sm:text-base leading-relaxed">
              La Business Unit Peinture avec une technologie de pointe définit les normes d’excellence dans la fabrication de peintures et produits connexes de qualité supérieure pour tout type de bâtiment.
            </p>
          </div>

          {/* Widescreen Video Player */}
          <div className="max-w-5xl mx-auto relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-white/20 pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-white/20 pointer-events-none" />
            
            <CustomVideoPlayer
              videoSrc="/sippec-bu-peinture.mp4"
              posterSrc="/placeholder-rectangle-developpemet.png"
              title="Business Unit Peinture SIPPEC"
              subtitle="EXCELLENCE CHIMIQUE & FORMULATIONS"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 border-t border-white/10 pt-12">
            {[
              { title: "Savoir-Faire Unique", desc: "Formulations haut de gamme pour les climats à forte humidité." },
              { title: "Technologie Allemande", desc: "Équipements de broyage et de dosage automatisés de dernière génération." },
              { title: "Haute Rétention", desc: "Pigments à haute résistance UV préservant l'éclat des façades." }
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-white/5 border border-white/5 rounded-none text-center">
                <h4 className="font-display text-sm uppercase text-brand-cyan mb-2">{item.title}</h4>
                <p className="font-sans text-white/60 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FINAL DEV DEV-STAGING LINK & SUB-NAV ────────────────────── */}
      <section className="py-16 bg-white border-t border-brand-light-gray/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
              <Award className="w-4 h-4" />
            </div>
            <span className="font-condensed text-xs uppercase tracking-wider text-brand-steel">SIPPEC : La Priorité Qualité depuis 2011</span>
          </div>

          <Magnetic strength={0.25}>
            <Link 
              href="/contact?service=commercial&message=Demande%20d'information%20sur%20les%20produits%20et%20garanties#contact-form"
              className="group inline-flex items-center gap-6 text-white font-condensed font-black tracking-widest text-xs uppercase px-8 py-4.5 bg-brand-blue hover:bg-brand-cyan transition-colors"
            >
              <span>Contacter nos ingénieurs R&D</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </Magnetic>
        </div>
      </section>

    </main>
  )
}
