'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, ArrowRight, Play, Pause, Volume2, VolumeX, Check, Phone, Award, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react'
import Magnetic from '@/components/Magnetic'
import TiltCard from '@/components/TiltCard'

interface VideoPlayerProps {
  videoSrc: string
  posterSrc: string
  title: string
  subtitle: string
}

function CustomVideoPlayer({ videoSrc, posterSrc, title, subtitle }: VideoPlayerProps) {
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
    <div className="relative w-full aspect-video bg-brand-dark-navy border border-white/10 shadow-2xl group overflow-hidden rounded-none">
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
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
          className="w-16 h-16 rounded-full bg-brand-orange/95 hover:bg-brand-blue text-white flex items-center justify-center shadow-2xl pointer-events-auto cursor-pointer border border-brand-orange/20 z-20"
          onClick={togglePlay}
        >
          {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5 fill-current" />}
        </motion.div>
      </div>

      {/* Floating details badge */}
      <div className="absolute top-4 left-4 bg-brand-ink/95 border-l border-brand-orange px-3 py-1.5 text-[9px] text-brand-concrete pointer-events-none hidden sm:block">
        <span className="font-condensed tracking-widest uppercase">{subtitle}</span>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex flex-col gap-3 transition-transform duration-300 z-10">
        
        {/* Progress bar */}
        <div className="w-full h-1 bg-white/20 relative cursor-pointer group-hover:h-1.5 transition-all">
          <div 
            className="absolute top-0 bottom-0 left-0 bg-brand-orange transition-all duration-100" 
            style={{ width: `${progress}%` }} 
          />
        </div>

        <div className="flex justify-between items-center text-white">
          <div className="text-left">
            <h4 className="font-display text-sm sm:text-base uppercase tracking-wider text-white mb-0.5">{title}</h4>
            <span className="text-[10px] font-mono text-brand-steel">SIPPEC ACADÉMIE DIRECT LECTEUR</span>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={togglePlay}
              className="bg-white/10 hover:bg-white/20 text-white p-2.5 border border-white/5 transition-colors cursor-pointer rounded-none"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={toggleMute}
              className="bg-white/10 hover:bg-white/20 text-white p-2.5 border border-white/5 transition-colors cursor-pointer rounded-none"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AcademiePage() {
  const [activeTab, setActiveTab] = useState<'ci' | 'bf'>('ci')
  const [galleryTab, setGalleryTab] = useState<'ci' | 'bf'>('ci')
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  // Moments Forts gallery items with actual project assets
  const galleryItems = [
    {
      title: "OPÉRATION GOUASSOU",
      date: "MARS 2020",
      image: "/slide-gouassou-hero-2.jpg",
      desc: "Formation technique pratique et dotation d'équipements pour nos artisans.",
      country: "ci"
    },
    {
      title: "OPÉRATION ISOPLAST",
      date: "2019",
      image: "/sippec-about-plasturgie.jpg",
      desc: "Qualification technique aux techniques de pose et étanchéité de conduits.",
      country: "ci"
    },
    {
      title: "RÉNOVATION ÉCOLE MAGIC SYSTEM",
      date: "2018",
      image: "/sippec-about-peinture.jpg",
      desc: "Mise en situation réelle avec le ravalement complet des peintures de l'école.",
      country: "ci"
    },
    {
      title: "LANCEMENT SIPPEC ACADÉMIE",
      date: "2018",
      image: "/cover-sippec-academie.jpg",
      desc: "Ouverture officielle du premier centre de formation de peintres à Yopougon.",
      country: "ci"
    },
    {
      title: "CENTRE TECHNIQUE BURKINA FASO",
      date: "6 JANVIER 2020",
      image: "/sippec-presence-afrique-cote-divoire.jpg",
      desc: "Lancement officiel de notre centre technique de formation professionnelle à Ouagadougou.",
      country: "bf"
    },
    {
      title: "COMMUNAUTÉ DE PEINTRES FASO",
      date: "COURANT 2020",
      image: "/sippec-chiffres.jpg",
      desc: "Accompagnement et perfectionnement technique des équipes de pose au Burkina Faso.",
      country: "bf"
    }
  ]

  const activeGalleryItems = galleryItems.filter(item => item.country === galleryTab)

  return (
    <main className="min-h-screen bg-white text-brand-ink">

      {/* ── 1. HERO BANNER ────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 bg-brand-concrete border-b border-brand-light-gray overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3 animate-pulse">
                SIPPEC ACADÉMIE // FORMATION PROFESSIONNELLE
              </span>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide uppercase leading-none text-brand-ink">
                1ER CENTRE DE FORMATION <br />
                <span className="text-brand-blue font-normal text-outline">EN CÔTE D'IVOIRE</span> <br />
                <span className="text-brand-orange font-normal">& AFRIQUE DE L'OUEST</span>
              </h1>
              <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed border-l-2 border-brand-orange pl-6 max-w-xl">
                La Sippec Académie forme gratuitement les artisans peintres et plombiers aux avancées techniques, méthodes de pose professionnelles et compétences organisationnelles.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="#inscription"
                  className="bg-brand-orange hover:bg-brand-blue text-white font-condensed font-black tracking-widest text-xs uppercase px-8 py-4.5 transition-colors duration-300 rounded-none cursor-pointer"
                >
                  S'inscrire Gratuitement
                </a>
                <a 
                  href="#formation-videos"
                  className="border border-brand-light-gray hover:border-brand-orange text-brand-ink font-condensed font-bold tracking-wider text-xs uppercase px-8 py-4.5 transition-all duration-300 rounded-none cursor-pointer"
                >
                  Voir les Démonstrations
                </a>
              </div>
            </div>

            {/* Right block: Clean blueprint frame */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-orange/30 pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-orange/30 pointer-events-none" />
              
              <div className="relative aspect-[4/3] bg-brand-light-gray overflow-hidden shadow-2xl border border-brand-light-gray rounded-none">
                <img
                  src="/cover-sippec-academie.jpg"
                  alt="SIPPEC Académie"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating active metrics */}
                <div className="absolute bottom-4 right-4 bg-brand-ink/95 border-l-2 border-brand-orange p-3.5 text-left pointer-events-none rounded-none">
                  <span className="font-display text-xl text-white block leading-none">+20 Peintres</span>
                  <span className="font-condensed text-[8px] text-brand-steel uppercase tracking-widest font-black block mt-1">Formés par jour depuis le 1er Août 2018</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. THE 4 PILLARS OF TRAINING ──────────────────────────────── */}
      <section className="py-24 bg-white border-b border-brand-light-gray/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange block uppercase mb-2">
              COMPÉTENCES ET MÉTIER
            </span>
            <h2 className="font-display text-4xl text-brand-ink uppercase tracking-wide">
              LES DISCIPLINES ENSEIGNÉES
            </h2>
            <div className="w-16 h-[2px] bg-brand-orange mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Cours théoriques", desc: "Étude des supports, préparation des surfaces, caractéristiques physiques des peintures et formulation." },
              { title: "Avancées techniques", desc: "Techniques d'application modernes, utilisation d'outillages spécialisés et calfeutrage." },
              { title: "Connaissance Produit", desc: "Maîtrise complète de la gamme SIPPEC (Plasturgie et Peinture) pour conseiller au mieux vos clients." },
              { title: "Standards Internationaux", desc: "Formations orientées vers le respect des normes internationales de sécurité, d'hygiène et de qualité." }
            ].map((pillar, idx) => (
              <div key={idx} className="bg-brand-concrete border border-brand-light-gray p-8 flex flex-col justify-between h-56 hover:border-brand-orange hover:bg-white transition-all duration-300 rounded-none relative group">
                <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-brand-light-gray/60 group-hover:border-brand-orange transition-colors" />
                <span className="font-display text-2xl text-brand-orange font-bold">0{idx + 1}.</span>
                <div className="text-left">
                  <h4 className="font-display text-lg text-brand-ink uppercase mb-2">{pillar.title}</h4>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. COUNTRY SHOWCASE SECTION (CI VS BF VIDEOS) ──────────────── */}
      <section id="formation-videos" className="py-24 bg-brand-concrete border-b border-brand-light-gray relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange block uppercase mb-2">
              DÉMONSTRATION EN VIDÉO
            </span>
            <h2 className="font-display text-4xl text-brand-ink uppercase tracking-wide">
              L'AVENTURE SIPPEC ACADÉMIE EN ACTION
            </h2>
            
            {/* Country Selector Tabs (Capsule layout) */}
            <div className="inline-flex bg-white border border-brand-light-gray p-1 mt-8 rounded-none">
              <button
                onClick={() => setActiveTab('ci')}
                className={`font-condensed text-xs uppercase font-black tracking-widest px-8 py-3 cursor-pointer transition-colors rounded-none ${activeTab === 'ci' ? 'bg-brand-orange text-white' : 'text-brand-steel hover:text-brand-ink'}`}
              >
                Antenne Côte d'Ivoire
              </button>
              <button
                onClick={() => setActiveTab('bf')}
                className={`font-condensed text-xs uppercase font-black tracking-widest px-8 py-3 cursor-pointer transition-colors rounded-none ${activeTab === 'bf' ? 'bg-brand-orange text-white' : 'text-brand-steel hover:text-brand-ink'}`}
              >
                Antenne Burkina Faso
              </button>
            </div>
          </div>

          <div className="max-w-5xl mx-auto mt-12 bg-white border border-brand-light-gray shadow-sm p-6 sm:p-10 rounded-none relative">
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-light-gray/60" />
            <AnimatePresence mode="wait">
              {activeTab === 'ci' ? (
                <motion.div
                  key="ci"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="grid lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 space-y-4 text-left">
                    <span className="font-condensed text-[9px] font-black text-brand-orange uppercase tracking-widest block">DEPUIS LE 1ER AOUT 2018</span>
                    <h3 className="font-display text-2xl text-brand-ink uppercase leading-tight">SIPPEC ACADÉMIE CÔTE D'IVOIRE</h3>
                    <p className="font-sans text-brand-steel text-xs leading-relaxed">
                      La Sippec Académie est le premier centre de formation de peintres en Côte d'Ivoire et en Afrique de l'Ouest. L'académie continue de recevoir plus de 20 nouveaux peintres par jour à Yopougon, Abidjan depuis son lancement le 1er Août 2018. Les avancées techniques, les méthodes de pose, et les compétences organisationnelles font l'objet des formations dispensées.
                    </p>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-2 text-xs font-condensed font-black text-brand-blue uppercase">
                        <Check className="w-4 h-4 text-brand-orange" />
                        <span>Kits de formation et outillages offerts</span>
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 relative">
                    <CustomVideoPlayer
                      videoSrc="/lancement-sippec-academie.mp4"
                      posterSrc="/cover-sippec-academie.jpg"
                      title="Lancement Sippec Académie CI"
                      subtitle="FORMATION CONTINUE DEPUIS 2018"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="bf"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="grid lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 space-y-4 text-left">
                    <span className="font-condensed text-[9px] font-black text-brand-orange uppercase tracking-widest block">DEPUIS LE 6 JANVIER 2020</span>
                    <h3 className="font-display text-2xl text-brand-ink uppercase leading-tight">SIPPEC ACADÉMIE BURKINA FASO</h3>
                    <p className="font-sans text-brand-steel text-xs leading-relaxed">
                      L'aventure continue au Burkina Faso! Le centre technique SIPPEC Burkina Faso ouvre ses portes à Ouagadougou, le 6 janvier 2020, pour accompagner la communauté de peintres présente au Burkina Faso. La famille SIPPEC Académie s'agrandit et traverse les frontières.
                    </p>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-2 text-xs font-condensed font-black text-brand-blue uppercase">
                        <Check className="w-4 h-4 text-brand-orange" />
                        <span>Extension Centre Ouagadougou</span>
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 relative">
                    <CustomVideoPlayer
                      videoSrc="/sippec-academy-burkina.mp4"
                      posterSrc="/cover-sippec-academie.jpg"
                      title="Sippec Academy Burkina Faso"
                      subtitle="OUVERTURE TECHNIQUE OUAGADOUGOU"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ── 4. CALL TO ACTION WITH FLAGS & MAP SILHOUETTES (BLUE BG - EXACT REPLICA) ── */}
      <section className="py-24 bg-[#005081] text-white relative overflow-hidden bg-dot-grid-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide leading-tight mb-12">
            INSCRIVEZ VOUS GRATUITEMENT EN APPELLANT LE:
          </h2>

          <div className="flex flex-col md:flex-row justify-center items-stretch gap-16 max-w-4xl mx-auto">
            
            {/* Côte d'Ivoire Block */}
            <div className="flex-1 flex flex-col items-center justify-between gap-6 relative p-6 bg-white/5 border border-white/10 rounded-none hover:border-brand-orange transition-colors">
              <div className="flex items-center gap-4">
                {/* Stylized flag marker icon */}
                <div className="w-16 h-12 bg-white flex items-center justify-center font-bold text-2xl shadow-md select-none rounded-none text-brand-ink">
                  🇨🇮
                </div>
                <div className="text-left">
                  <span className="font-display text-2xl uppercase tracking-wider block leading-tight">Côte d'Ivoire</span>
                  <span className="font-condensed text-[9px] text-brand-cyan uppercase tracking-widest font-bold">1er Centre de formation</span>
                </div>
              </div>
              
              {/* Hand-drawn curved arrow indicator */}
              <div className="my-2 select-none">
                <svg className="w-12 h-10 text-white/40" fill="none" viewBox="0 0 100 50">
                  <path d="M50 5 Q 70 25 50 45" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
                  <path d="M45 40 L 50 45 L 55 40" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </div>

              <a 
                href="tel:+22587102020" 
                className="bg-brand-orange hover:bg-white hover:text-brand-blue border border-brand-orange/20 text-white font-condensed font-black tracking-widest text-sm uppercase px-10 py-4.5 transition-all duration-300 rounded-full w-full cursor-pointer shadow-lg text-center"
              >
                +225 87 10 20 20
              </a>
            </div>

            {/* Burkina Faso Block */}
            <div className="flex-1 flex flex-col items-center justify-between gap-6 relative p-6 bg-white/5 border border-white/10 rounded-none hover:border-brand-orange transition-colors">
              <div className="flex items-center gap-4">
                {/* Stylized flag marker icon */}
                <div className="w-16 h-12 bg-white flex items-center justify-center font-bold text-2xl shadow-md select-none rounded-none text-brand-ink">
                  🇧🇫
                </div>
                <div className="text-left">
                  <span className="font-display text-2xl uppercase tracking-wider block leading-tight">Burkina Faso</span>
                  <span className="font-condensed text-[9px] text-brand-cyan uppercase tracking-widest font-bold">Ouagadougou 2020</span>
                </div>
              </div>
              
              {/* Hand-drawn curved arrow indicator */}
              <div className="my-2 select-none">
                <svg className="w-12 h-10 text-white/40" fill="none" viewBox="0 0 100 50">
                  <path d="M50 5 Q 30 25 50 45" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
                  <path d="M45 40 L 50 45 L 55 40" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </div>

              <div className="w-full flex flex-col gap-2.5">
                <a 
                  href="tel:+22655026363" 
                  className="bg-brand-orange hover:bg-white hover:text-brand-blue border border-brand-orange/20 text-white font-condensed font-black tracking-widest text-sm uppercase px-10 py-4.5 transition-all duration-300 rounded-full w-full cursor-pointer shadow-lg text-center"
                >
                  +226 55 02 63 63
                </a>
                <span className="font-condensed text-[8px] text-brand-cyan uppercase tracking-widest font-bold block mt-1">L'aventure continue au Burkina Faso!</span>
              </div>
            </div>

          </div>

          <p className="font-sans text-white/50 text-[10px] mt-16 max-w-xl mx-auto">
            *Les inscriptions téléphoniques sont ouvertes du lundi au vendredi de 08:00 à 17:00.
          </p>

        </div>
      </section>

      {/* ── 5. LES MOMENTS FORTS DE LA ACADÉMIE (GRID GALLERY - EXACT REPLICA STYLE) ── */}
      <section className="py-24 bg-[#00a8e6] text-white relative overflow-hidden bg-dot-grid-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase text-white leading-none">
              LES MOMENTS FORTS DE LA SIPPEC ACADÉMIE
            </h2>
            
            {/* Gallery Country Switcher capsule */}
            <div className="inline-flex bg-white/10 border border-white/20 p-1 mt-8 rounded-full">
              <button
                onClick={() => setGalleryTab('ci')}
                className={`font-condensed text-[11px] font-black uppercase tracking-widest px-6 py-2.5 cursor-pointer transition-colors rounded-full ${galleryTab === 'ci' ? 'bg-white text-[#00a8e6]' : 'text-white hover:bg-white/5'}`}
              >
                Côte d'Ivoire
              </button>
              <button
                onClick={() => setGalleryTab('bf')}
                className={`font-condensed text-[11px] font-black uppercase tracking-widest px-6 py-2.5 cursor-pointer transition-colors rounded-full ${galleryTab === 'bf' ? 'bg-white text-[#00a8e6]' : 'text-white hover:bg-white/5'}`}
              >
                Burkina Faso
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center mt-12">
            
            {/* Left Column: Visual collage with painter illustration placeholder */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="relative p-3 bg-white/10 border border-white/20 shadow-2xl rounded-none w-64 group">
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/30" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/30" />
                
                <div className="relative aspect-[3/4] bg-brand-dark-navy overflow-hidden">
                  <img
                    src="/cover-sippec-academie.jpg"
                    alt="Artisan SIPPEC"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex flex-col justify-end p-4 text-left">
                    <span className="font-condensed text-[8px] font-black text-brand-cyan tracking-widest uppercase block mb-1">APPLICATEURS AGRÉÉS</span>
                    <h4 className="font-display text-base text-white uppercase tracking-wider block">QUALIFICATION D'ARTISANS</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 2x2 Clean grid of moments cards as in screenshot */}
            <div className="lg:col-span-9 relative">
              
              {/* Slider arrow indicators on borders */}
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 hidden xl:block select-none pointer-events-none opacity-40">
                <ChevronLeft className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 hidden xl:block select-none pointer-events-none opacity-40">
                <ChevronRight className="w-8 h-8 text-white" />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {activeGalleryItems.map((item, idx) => (
                    <motion.div
                      layout
                      key={item.title}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white text-brand-ink border border-white/10 overflow-hidden flex flex-col justify-between group h-[290px] shadow-lg rounded-none relative text-left"
                    >
                      <div className="relative h-44 bg-brand-concrete overflow-hidden shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            const p = e.currentTarget.parentElement
                            if (p) {
                              const div = document.createElement('div')
                              div.className = "absolute inset-0 bg-brand-blue/10 flex items-center justify-center text-3xl"
                              div.textContent = "📸"
                              p.appendChild(div)
                            }
                          }}
                        />
                      </div>

                      {/* Header block with title and year separated by divider */}
                      <div className="p-4 border-t border-brand-light-gray bg-white flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="font-display text-sm uppercase text-brand-ink leading-tight">
                            {item.title}
                          </h4>
                          <span className="font-condensed text-[9px] font-black text-brand-orange uppercase whitespace-nowrap">
                            {item.date}
                          </span>
                        </div>
                        <p className="font-sans text-brand-steel text-[10px] leading-relaxed mt-2 line-clamp-2">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ── 6. REGISTRATION FORM & BENEFITS ───────────────────────────── */}
      <section id="inscription" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Block - Benefits */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="font-condensed text-[10px] font-black tracking-widest text-brand-orange block uppercase">
                FORMULAIRE D'INSCRIPTION ACADÉMIE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-brand-ink uppercase leading-[0.95]">
                REJOIGNEZ LA <br />
                <span className="text-brand-blue">COMMUNAUTÉ</span>
              </h2>

              <p className="font-sans text-brand-steel text-sm leading-relaxed">
                Inscrivez-vous gratuitement dès aujourd'hui à la SIPPEC Académie et bénéficiez de réductions professionnelles, de kits techniques offerts et de nombreux avantages sur l'ensemble de la gamme de peintures et conduits SIPPEC.
              </p>

              <div className="space-y-3.5 pt-4">
                {[
                  "Formations 100% gratuites animées par des experts qualifiés.",
                  "Certifications d'applicateur agréé remises en fin de cycle.",
                  "Accès à des tarifs préférentiels d'usine et cadeaux promotionnels.",
                  "Insertion dans notre annuaire national de peintres recommandés."
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                    <span className="font-sans text-brand-ink text-xs">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Block - The Interactive Form */}
            <div className="lg:col-span-7 bg-brand-concrete border border-brand-light-gray p-8 sm:p-10 relative rounded-none">
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-brand-light-gray/60" />
              
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 text-left"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">NOM *</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="EX: KOUAMÉ" 
                          className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">PRÉNOM *</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="EX: JEAN" 
                          className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange rounded-none"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">TÉLÉPHONE *</label>
                        <input 
                          type="tel" 
                          required 
                          placeholder="EX: +225 07 00 00 00 00" 
                          className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">VILLE *</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="EX: ABIDJAN" 
                          className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange rounded-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">MÉTIER / SPÉCIALITÉ *</label>
                      <select 
                        required
                        className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange rounded-none"
                      >
                        <option value="">SÉLECTIONNER VOTRE SPÉCIALITÉ...</option>
                        <option value="peintre">PEINTRE PROFESSIONNEL</option>
                        <option value="plombier">PLOMBIER / APPLICATEUR PVC</option>
                        <option value="quincaillier">REVENDEUR / QUINCAILLIER</option>
                        <option value="autre">AUTRE MÉTIER DU BÂTIMENT</option>
                      </select>
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full group flex items-center justify-between gap-6 bg-brand-orange text-white font-condensed font-black uppercase tracking-widest text-xs px-8 py-4.5 hover:bg-brand-blue hover:text-white transition-colors duration-300 rounded-none cursor-pointer"
                      >
                        <span>ENVOYER MA DEMANDE D'INSCRIPTION</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <span className="text-5xl">🎉</span>
                    <h3 className="font-display text-2xl text-brand-ink uppercase">DEMANDE ENREGISTRÉE !</h3>
                    <p className="font-sans text-brand-steel text-xs max-w-sm mx-auto leading-relaxed">
                      Merci pour votre demande. Un conseiller technique de la SIPPEC Académie prendra contact avec vous par téléphone sous 48 heures pour valider votre inscription.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="text-xs font-condensed font-black tracking-widest text-brand-orange hover:text-brand-blue uppercase inline-flex items-center gap-1.5 pt-4 cursor-pointer"
                    >
                      <span>Inscrire une autre personne</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}
