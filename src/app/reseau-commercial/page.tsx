'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Play, Pause, Volume2, VolumeX, Store, ClipboardCheck, MessageSquare, Megaphone, ShieldCheck, MapPin, Landmark, X, ChevronRight, Globe, Award } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Magnetic from '@/components/Magnetic'
import TiltCard from '@/components/TiltCard'

function PartnerCard({ 
  type, 
  title, 
  description, 
  badge, 
  formUrl, 
  ctaText 
}: { 
  type: 'national' | 'international', 
  title: string, 
  description: string, 
  badge: string, 
  formUrl: string, 
  ctaText: string 
}) {
  const [sp, setSp] = useState({ x: 0, y: 0, on: false })
  const isNational = type === 'national'

  return (
    <TiltCard intensity={5} className="w-full flex">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setSp({ x: e.clientX - r.left, y: e.clientY - r.top, on: true })
        }}
        onMouseLeave={() => setSp(s => ({ ...s, on: false }))}
        className={`bg-white border p-8 md:p-10 flex flex-col justify-between h-full w-full relative overflow-hidden shadow-xl group transition-all duration-300 ${
          isNational ? 'hover:border-brand-cyan/70 border-brand-light-gray' : 'hover:border-brand-orange/70 border-brand-light-gray'
        }`}
      >
        {/* Spotlight overlay */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            opacity: sp.on ? 1 : 0,
            background: isNational
              ? `radial-gradient(240px circle at ${sp.x}px ${sp.y}px, rgba(0,168,230,0.06) 0%, transparent 80%)`
              : `radial-gradient(240px circle at ${sp.x}px ${sp.y}px, rgba(232,82,26,0.06) 0%, transparent 80%)`,
          }}
        />

        {/* Outline focus corners */}
        <div className={`absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 group-hover:scale-105 transition-transform ${
          isNational ? 'border-brand-cyan/30 group-hover:border-brand-cyan' : 'border-brand-orange/30 group-hover:border-brand-orange'
        }`} />
        <div className={`absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 group-hover:scale-105 transition-transform ${
          isNational ? 'border-brand-cyan/30 group-hover:border-brand-cyan' : 'border-brand-orange/30 group-hover:border-brand-orange'
        }`} />

        <div className="relative z-10 flex-1 flex flex-col justify-between">
          <div>
            <span className={`font-condensed text-[10px] font-bold tracking-widest block uppercase mb-4 ${
              isNational ? 'text-brand-cyan' : 'text-brand-orange'
            }`}>
              {badge}
            </span>
            
            <h3 className="font-display text-3xl text-brand-ink uppercase tracking-wide mb-5">
              {title}
            </h3>
            
            <p className="font-sans text-brand-steel text-sm leading-relaxed mb-8">
              {description}
            </p>
          </div>

          <div className="pt-2">
            <Magnetic strength={0.25}>
              <Link 
                href={formUrl}
                className={`btn-glow group inline-flex items-center justify-between gap-8 text-white font-condensed font-black tracking-widest text-xs uppercase px-8 py-4 ${
                  isNational 
                    ? 'bg-brand-blue border border-brand-blue hover:bg-brand-cyan hover:border-brand-cyan' 
                    : 'bg-brand-orange border border-brand-orange hover:bg-brand-orange/90 hover:border-brand-orange/90'
                }`}
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  )
}

export default function ReseauCommercialPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [stats, setStats] = useState({ villes: 0, pays: 0, employes: 0 })
  const [activeModal, setActiveModal] = useState<string | null>(null)

  // Count up stats logic
  useEffect(() => {
    const duration = 2000
    const steps = 85
    const stepTime = duration / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      setStats({
        villes: Math.min(Math.floor((14 / steps) * currentStep), 14),
        pays: Math.min(Math.floor((9 / steps) * currentStep), 9),
        employes: Math.min(Math.floor((600 / steps) * currentStep), 600)
      })

      if (currentStep >= steps) clearInterval(timer)
    }, stepTime)

    return () => clearInterval(timer)
  }, [])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause()
      else videoRef.current.play().catch(() => {})
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. HERO BANNER - ANIMATED & SPATIAL (COLOR BLOCK BACKGROUND) ───── */}
      <section className="relative pt-36 pb-20 bg-[#e8eff5] border-b border-brand-light-gray/60 overflow-hidden">
        {/* Fine architectural lines */}
        <div className="absolute top-0 bottom-0 left-[10%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 right-[10%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.span 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-4"
            >
              CANAUX LOGISTIQUES & EXPORTS
            </motion.span>
            
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] text-brand-ink uppercase tracking-tighter mb-8 overflow-hidden">
              <motion.span 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                RÉSEAU COMMERCIAL
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block text-brand-blue font-normal text-outline"
              >
                DEVELOPPEMENT EXPORT.
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-brand-steel text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl border-l-[3px] border-brand-cyan pl-8 py-2"
            >
              Une infrastructure d'expédition intégrée, reliant le complexe industriel de Yopougon N'dotré aux grands chantiers nationaux et sous-régionaux de l'Afrique de l'Ouest.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ── 2. FULL-SCREEN BACKGROUND VIDEO BANNER (SIPPEC CAMION) ────────── */}
      <section className="relative w-full h-[90vh] md:h-[110vh] bg-brand-dark-navy overflow-hidden border-b border-brand-light-gray/60">
        <video
          ref={videoRef}
          src="/notre-histoire-video.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover opacity-80"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-navy/90 via-transparent to-brand-dark-navy/20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-white/5 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 left-[60%] w-[1px] bg-white/5 pointer-events-none hidden md:block" />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.02] pointer-events-none" />

        {/* Video Player overlay controls */}
        <div className="absolute bottom-12 left-6 right-6 sm:left-12 sm:right-12 z-30 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-lg bg-brand-ink/95 border-l-4 border-brand-cyan p-6 sm:p-8 text-white shadow-2xl"
          >
            <span className="font-condensed text-[10px] tracking-widest text-brand-steel block uppercase mb-2 font-black">
              UNITÉ LOGISTIQUE // EXPÉDITIONS
            </span>
            <p className="font-sans text-xs sm:text-sm text-brand-concrete/90 leading-relaxed">
              Nos flottes de livraison et plateformes d'expédition assurent un flux continu de matériaux vers nos chantiers et quincailleries partenaires.
            </p>
          </motion.div>

          <div className="flex gap-3 self-end sm:self-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={togglePlay}
              className="bg-brand-ink/95 hover:bg-brand-cyan text-white p-4 border border-white/10 transition-colors cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleMute}
              className="bg-brand-ink/95 hover:bg-brand-cyan text-white p-4 border border-white/10 transition-colors cursor-pointer"
              title={isMuted ? 'Activer le son' : 'Couper le son'}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 animate-pulse" />}
            </motion.button>
          </div>
        </div>

        {/* Technical tag */}
        <div className="absolute top-8 right-8 bg-brand-ink/95 border-l border-brand-cyan px-4 py-2 text-[10px] text-brand-concrete hidden sm:block">
          <span className="font-condensed tracking-widest uppercase">FILM LOGISTIQUE // FLOTTE CAMIONS SIPPEC</span>
        </div>
      </section>

      {/* ── 3. PRÉSENCE EN CÔTE D'IVOIRE & EN AFRIQUE (SPACIOUS & BIG MAP) ──── */}
      <section className="py-32 bg-brand-concrete border-b border-brand-light-gray/60 relative">
        <div className="absolute inset-0 bg-dot-grid opacity-[0.02] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Title & Description scroll-reveal */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                TERRITOIRES & EXPORTS
              </span>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-brand-ink uppercase tracking-wide leading-[0.95]">
                PRÉSENCE EN CÔTE D'IVOIRE <br />
                <span className="text-brand-blue">& EN AFRIQUE</span>
              </h2>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 lg:border-l lg:border-brand-light-gray/60 lg:pl-10"
            >
              <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed">
                SIPPEC accompagne et facilite le quotidien de millions d’utilisateurs à travers l’Afrique. La politique d’export de la Sippec vise à conduire les affaires de l’entreprise d’une manière responsable en suivant les directives élaborées par les lois et règlementations de la zone UEMOA. Notre objectif aujourd’hui est de maintenir notre excellente image de qualité et de service auprès des utilisateurs, mais aussi de véhiculer nos valeurs en dehors des frontières ivoiriennes en nous appuyant sur un réseau de distribution actif vers plus de pays.
              </p>
            </motion.div>

          </div>

          {/* Large layout: Map and Stats */}
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side: Large metrics block with individual stagger reveals */}
            <div className="lg:col-span-3 space-y-6">
              {[
                { value: stats.villes, suffix: '', label: "Villes majeures en Côte d'Ivoire", desc: "Un réseau logistique interconnecté reliant Abidjan aux dépôts régionaux." },
                { value: stats.pays, suffix: '', label: "Pays d'exportation en Afrique", desc: "Exportation active conforme aux normes UEMOA et CEDEAO." },
                { value: stats.employes, suffix: '+', label: "Collaborateurs Directs en production", desc: "Ingénieurs, opérateurs de production et techniciens logistiques." }
              ].map((st, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-brand-light-gray p-8 relative shadow-sm hover:border-brand-cyan transition-colors"
                >
                  <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-brand-cyan" />
                  
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-display text-5xl sm:text-6xl text-brand-blue leading-none">
                      {st.value}
                    </span>
                    <span className="font-display text-4xl text-brand-cyan leading-none">{st.suffix}</span>
                  </div>
                  
                  <span className="font-condensed text-[11px] text-brand-ink uppercase tracking-widest font-black block mb-2 leading-tight">
                    {st.label}
                  </span>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">
                    {st.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Right side: LARGE MAP IMAGE (Fully visible and sharp) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-9"
            >
              <div className="bg-white border border-brand-light-gray p-6 sm:p-8 shadow-2xl relative group">
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />
                
                <div className="overflow-hidden bg-brand-concrete">
                  <img
                    src="/sippec-presence-afrique-cote-divoire.jpg"
                    alt="Carte de la présence de SIPPEC en Côte d'Ivoire et Afrique de l'Ouest"
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                
                <div className="mt-6 pt-4 border-t border-brand-light-gray/60 flex justify-between items-center text-[11px] text-brand-steel">
                  <span className="font-condensed tracking-widest uppercase">FIGURE 03 // CARTE LOGISTIQUE & FLUX D'EXPORTS UEMOA</span>
                  <span className="font-bold text-brand-blue uppercase tracking-wider font-condensed">RÉSEAU DISTRIBUTEURS</span>
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ── 4. DEVENIR DISTRIBUTEUR & QUADRANT (DYNAMIC & ANIMATED) ─────────── */}
      <section id="distributeur" className="py-32 bg-brand-concrete border-b border-brand-light-gray/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header block */}
          <div className="max-w-3xl mb-16">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3 animate-pulse"
            >
              PROGRAMME PARTENAIRES AGRÉÉS
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-5xl sm:text-6xl text-brand-ink uppercase tracking-wide leading-tight mb-8"
            >
              NOS PROGRAMMES DE PARTENARIAT
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed border-l-2 border-brand-cyan pl-6"
            >
              Afin de mieux répondre aux spécificités de votre activité, nous avons structuré nos canaux de partenariat en deux programmes distincts. Sélectionnez le profil correspondant à votre implantation géographique.
            </motion.p>
          </div>

          {/* Two distinct side-by-side cards: National & International */}
          <div className="grid md:grid-cols-2 gap-8 mb-16 items-stretch">
            {/* CARD 1: National (Côte d'Ivoire) */}
            <TiltCard intensity={4} className="w-full flex">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-brand-light-gray p-8 md:p-10 flex flex-col justify-between h-full w-full relative overflow-hidden shadow-xl group hover:border-brand-cyan/70 transition-all duration-300"
              >
                {/* Outline focus corners */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-brand-cyan/20 group-hover:border-brand-cyan transition-colors" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-brand-cyan/20 group-hover:border-brand-cyan transition-colors" />

                <div className="relative z-10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-2 h-2 bg-brand-cyan rounded-full" />
                      <span className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan uppercase block">
                        CÔTE D'IVOIRE // PROGRAMME LOCAL
                      </span>
                    </div>
                    
                    <h3 className="font-display text-3xl text-brand-ink uppercase tracking-wide mb-4">
                      Lancement de Dossier de Partenariat
                    </h3>
                    
                    <p className="font-sans text-brand-steel text-sm leading-relaxed mb-6">
                      Vous êtes propriétaire d’un magasin détaillant ou d’une quincaillerie en Côte d’Ivoire, ou vous souhaitez vous établir avec une activité solide de la vente au détail. Commercialisez nos solutions peintures (Champion, Royal) et Plasturgie avec l'appui logistique et technique permanent de nos équipes.
                    </p>

                    <div className="border-t border-brand-light-gray/60 pt-4 mb-8">
                      <span className="font-condensed text-[9px] font-bold tracking-wider text-brand-ink uppercase block mb-3">CRITÈRES & AVANTAGES NATIONAUX :</span>
                      <ul className="space-y-2.5">
                        <li className="flex items-start gap-2.5 text-xs text-brand-steel">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 flex-shrink-0" />
                          <span>Disposer d'un local commercial dans une zone à fort trafic.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-brand-steel">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 flex-shrink-0" />
                          <span>Approvisionnement prioritaire et tarifs dégressifs.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-brand-steel">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 flex-shrink-0" />
                          <span>Mise à disposition gratuite de kits PLV et de supports physiques.</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Magnetic strength={0.25}>
                      <Link 
                        href="/contact?service=commercial&message=Demande%20de%20partenariat%20distributeur%20national%20cote%20d%20ivoire#contact-form"
                        className="group inline-flex items-center justify-between gap-8 text-white font-condensed font-black tracking-widest text-xs uppercase px-8 py-4 bg-brand-blue border border-brand-blue hover:bg-brand-cyan hover:border-brand-cyan transition-all"
                      >
                        <span>Devenir Distributeur CI</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </Link>
                    </Magnetic>
                  </div>
                </div>
              </motion.div>
            </TiltCard>

            {/* CARD 2: International (Export) */}
            <TiltCard intensity={4} className="w-full flex">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-brand-light-gray p-8 md:p-10 flex flex-col justify-between h-full w-full relative overflow-hidden shadow-xl group hover:border-brand-orange/70 transition-all duration-300"
              >
                {/* Outline focus corners */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-brand-orange/20 group-hover:border-brand-orange transition-colors" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-brand-orange/20 group-hover:border-brand-orange transition-colors" />

                <div className="relative z-10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-2 h-2 bg-brand-orange rounded-full" />
                      <span className="font-condensed text-[10px] font-black tracking-widest text-brand-orange block uppercase mb-4">
                        OPPORTUNITÉ INTERNATIONALE // EXPORT ET UEMOA
                      </span>
                    </div>
                    
                    <h3 className="font-display text-3xl text-brand-ink uppercase tracking-wide mb-4">
                      Échanges & Distribution Export
                    </h3>
                    
                    <p className="font-sans text-brand-steel text-sm leading-relaxed mb-6">
                      Vous avez une bonne connaissance du marché de la construction dans lequel vous êtes déjà établis ou vous souhaitez vous établir à l'étranger. Devenez distributeur international des produits SIPPEC. Vous profiterez ainsi de l'appui d'une structure complète de soutien assurée par l'équipe SIPPEC tout entière.
                    </p>

                    <div className="border-t border-brand-light-gray/60 pt-4 mb-8">
                      <span className="font-condensed text-[9px] font-bold tracking-wider text-brand-ink uppercase block mb-3">SERVICES & SUPPORTS EXPORT :</span>
                      <ul className="space-y-2.5">
                        <li className="flex items-start gap-2.5 text-xs text-brand-steel">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-1.5 flex-shrink-0" />
                          <span>Logistique internationale intégrée et expéditions optimisées.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-brand-steel">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-1.5 flex-shrink-0" />
                          <span>Conditions commerciales spécifiques et facturation Hors-Taxes.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-brand-steel">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-1.5 flex-shrink-0" />
                          <span>Assistance technique et formation des applicateurs locaux.</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Magnetic strength={0.25}>
                      <Link 
                        href="/contact?service=commercial&message=Demande%20de%20partenariat%20distributeur%20international%20export#contact-form"
                        className="group inline-flex items-center justify-between gap-8 text-white font-condensed font-black tracking-widest text-xs uppercase px-8 py-4 bg-brand-orange border border-brand-orange hover:bg-brand-orange/90 hover:border-brand-orange/90 transition-all"
                      >
                        <span>Dossier International</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </Link>
                    </Magnetic>
                  </div>
                </div>
              </motion.div>
            </TiltCard>
          </div>

          {/* Grid Quadrant - Fine borders with stagger reveals */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-brand-light-gray/80 bg-white shadow-sm mb-16">
            {[
              {
                icon: <ClipboardCheck className="w-6 h-6 text-brand-cyan" />,
                title: "Plan & formation",
                desc: "Formations techniques certifiées Sippec Académie pour vos équipes de vente et applicateurs agréés sur site."
              },
              {
                icon: <Store className="w-6 h-6 text-brand-cyan" />,
                title: "Solutions point de vente",
                desc: "Mobilier d'exposition sur-mesure, présentoirs de quincaillerie et racks de stockage optimisés pour vos surfaces."
              },
              {
                icon: <MessageSquare className="w-6 h-6 text-brand-cyan" />,
                title: "Outils de communication",
                desc: "Mise à disposition de nuanciers physiques réels, fiches techniques plasturgie et catalogues imprimés premium."
              },
              {
                icon: <Megaphone className="w-6 h-6 text-brand-cyan" />,
                title: "Visibilité et croissance",
                desc: "Campagnes digitales géolocalisées et référencement officiel de votre point de vente sur notre portail."
              }
            ].map((adv, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 flex flex-col justify-between h-[280px] border-r border-b border-brand-light-gray/60 last:border-r-0 lg:border-b-0 group hover:bg-brand-concrete/30 transition-colors"
              >
                <div>
                  <div className="mb-6">{adv.icon}</div>
                  <h4 className="font-display text-lg text-brand-ink uppercase tracking-wide mb-3">
                    {adv.title}
                  </h4>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">
                    {adv.desc}
                  </p>
                </div>

                <div className="text-[10px] font-condensed tracking-widest text-brand-blue uppercase font-bold pt-3 border-t border-brand-light-gray/30">
                  Option incluse
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 5. DETAILED SERVICES MODALS ─────────────────────────────────────── */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark-navy/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-brand-light-gray w-full max-w-lg p-8 relative shadow-2xl text-brand-ink rounded-none animate-in fade-in"
            >
              <button 
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-brand-steel hover:text-brand-ink transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === 'reseau' && (
                <div>
                  <span className="font-condensed text-[10px] font-bold text-brand-cyan tracking-widest block uppercase mb-1">
                    Logistique Nationale
                  </span>
                  <h3 className="font-display text-2xl uppercase text-brand-blue mb-4 border-b border-brand-light-gray pb-2">
                    NOTRE RÉSEAU COMMERCIAL
                  </h3>
                  <p className="font-sans text-xs text-brand-steel leading-relaxed mb-6">
                    SIPPEC dispose de points de stocks et de chargés d'affaires présents dans les principaux pôles d'activités nationaux :
                  </p>
                  <ul className="space-y-3 font-sans text-xs text-brand-ink">
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Sud / Abidjan :</strong> Siège & Centre Logistique Principal (Yopougon N'dotré).</span>
                    </li>
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Centre / Bouaké :</strong> Dépôt régional de distribution.</span>
                    </li>
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Nord / Korhogo :</strong> Point d'approvisionnement régional.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Ouest / San Pedro :</strong> Distribution maritime et industrielle.</span>
                    </li>
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  )
}
