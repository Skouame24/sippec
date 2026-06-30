'use client'

import Link from 'next/link'
import { ArrowRight, Star, Shield, Zap, Users, ShieldCheck, Paintbrush, Pipette, Settings } from 'lucide-react'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import UniversSection from '@/components/UniversSection'
import produits from '@/data/produits.json'
import TiltCard from '@/components/TiltCard'
import Magnetic from '@/components/Magnetic'
import WordReveal from '@/components/WordReveal'
import AuroraBackground from '@/components/AuroraBackground'
import RevealImage from '@/components/RevealImage'

const valeurs = [
  { icon: <Star className="w-5 h-5 text-brand-cyan" />, titre: 'EXCELLENCE SANS CONCESSION', desc: 'Des matières sélectionnées et formulées avec rigueur sous directives techniques strictes pour une durabilité maximale.' },
  { icon: <Shield className="w-5 h-5 text-brand-cyan" />, titre: 'PROTÉGER VOS INFRASTRUCTURES', desc: 'Chaque lot sortant de nos lignes subit des tests de pression et de résistance extrêmes validés en laboratoire.' },
  { icon: <Zap className="w-5 h-5 text-brand-cyan" />, titre: 'INNOVATION D\'ICI', desc: 'Des solutions conçues et adaptées spécifiquement aux contraintes climatiques et environnementales d\'Afrique de l\'Ouest.' },
  { icon: <Users className="w-5 h-5 text-brand-cyan" />, titre: 'ACCOMPAGNER LE COMPAGNONNAGE', desc: 'Sippec Académie forme gratuitement chaque année des centaines d\'artisans et d\'applicateurs aux techniques de pointe.' },
]

const solutionsAccueil = [
  {
    num: '01',
    label: 'GESTION DE L\'EAU & RÉSEAUX',
    icon: <Pipette className="w-6 h-6 text-brand-cyan" />,
    desc: 'Tubes PVC pression et PEHD certifiés pour l\'acheminement sécurisé d\'eau potable et les réseaux d\'assainissement.',
    url: '/catalogue?categorie=plasturgie&sous=gestion-eau',
    ref: 'SYS.REF // PLASTURGIE_NETWORKS_01'
  },
  {
    num: '02',
    label: 'BÂTIMENT & DÉCORATION',
    icon: <Paintbrush className="w-6 h-6 text-brand-cyan" />,
    desc: 'Peintures de finition Royal et Champion, enduits et revêtements de façade haute performance contre les UV.',
    url: '/catalogue?categorie=peinture&sous=revetement-interieur',
    ref: 'SYS.REF // PAINT_BUILDING_02'
  },
  {
    num: '03',
    label: 'STOCKAGE & ASSAINISSEMENT',
    icon: <Settings className="w-6 h-6 text-brand-cyan" />,
    desc: 'Cuves de stockage d\'eau Roto Cuve (verticales et horizontales) stabilisées UV et fosses septiques rotomoulées.',
    url: '/catalogue?categorie=plasturgie&sous=stockage-eau',
    ref: 'SYS.REF // PLASTURGIE_STORAGE_03'
  },
  {
    num: '04',
    label: 'INDUSTRIE & SPÉCIALITÉS',
    icon: <Shield className="w-6 h-6 text-brand-cyan" />,
    desc: 'Revêtements anticorrosion ACQPA, résines de sols industriels et peintures de signalisation routière Maestria.',
    url: '/catalogue?categorie=peinture&sous=anticorrosion',
    ref: 'SYS.REF // PAINT_TECHNICAL_04'
  }
]

// ── SolutionCard: isolated component for proper useState hook usage ───────────
function SolutionCard({ sol, cardVariants }: { sol: typeof solutionsAccueil[number], cardVariants: any }) {
  const [sp, setSp] = useState({ x: 0, y: 0, on: false })

  return (
    <TiltCard intensity={8}>
      <motion.div
        variants={cardVariants}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setSp({ x: e.clientX - r.left, y: e.clientY - r.top, on: true })
        }}
        onMouseLeave={() => setSp(s => ({ ...s, on: false }))}
        className="bg-white border border-brand-light-gray p-8 flex flex-col justify-between h-[310px] relative group hover:border-brand-cyan transition-all duration-300 shadow-sm overflow-hidden"
      >
        {/* Hover Spotlight */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            opacity: sp.on ? 1 : 0,
            background: `radial-gradient(200px circle at ${sp.x}px ${sp.y}px, rgba(0,168,230,0.08) 0%, transparent 75%)`,
          }}
        />
        {/* Corner crosshairs */}
        <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-brand-light-gray/60 group-hover:border-brand-cyan transition-colors duration-300" />
        <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-brand-light-gray/60 group-hover:border-brand-cyan transition-colors duration-300" />
        <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-brand-light-gray/60 group-hover:border-brand-cyan transition-colors duration-300" />
        <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-brand-light-gray/60 group-hover:border-brand-cyan transition-colors duration-300" />
        <span className="absolute top-3 right-3 font-mono text-[8px] text-brand-steel/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          X: {parseInt(sol.num) * 17} Y: {parseInt(sol.num) * 23}
        </span>
        <div className="relative z-20">
          <div className="flex justify-between items-center mb-6">
            <div className="w-12 h-12 border border-brand-light-gray group-hover:border-brand-cyan transition-colors flex items-center justify-center bg-brand-concrete/40 relative overflow-hidden">
              {sol.icon}
              <span className="absolute inset-0 bg-brand-cyan/5 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
            </div>
            <span className="font-display text-4xl text-outline opacity-20 select-none">{sol.num}</span>
          </div>
          <h3 className="font-display text-xl text-brand-ink uppercase leading-tight mb-3 group-hover:text-brand-cyan transition-colors">{sol.label}</h3>
          <p className="font-sans text-brand-steel text-xs leading-relaxed">{sol.desc}</p>
        </div>
        <div className="pt-4 border-t border-brand-light-gray/40 mt-4 relative z-20">
          <div className="flex flex-col gap-3">
            <Link href={sol.url} className="btn-glow flex items-center justify-between text-[11px] font-condensed font-black tracking-widest text-brand-blue hover:text-brand-cyan transition-colors uppercase">
              <span>Découvrir les produits</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>
            <span className="font-mono text-[8px] text-brand-steel/50 tracking-widest uppercase">{sol.ref}</span>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  )
}

export default function HomePage() {
  const [activeDiv, setActiveDiv] = useState<'plasturgie' | 'peinture'>('plasturgie')

  const produitsVedettes = [
    produits.find(p => p.id === 'royal'),          // Peinture
    produits.find(p => p.id === 'tubes-pvc'),      // Plasturgie
    produits.find(p => p.id === 'graffiato'),      // Peinture
    produits.find(p => p.id === 'cuves-stockage')  // Plasturgie
  ].filter((p): p is typeof produits[number] => p !== undefined)

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 14
      }
    }
  }

  return (
    <main className="bg-white min-h-screen overflow-hidden">

      {/* Hero Section */}
      <Hero />

      {/* ── 1.5. WELCOME IDENTITY SECTION */}
      <section className="py-24 bg-white border-b border-brand-light-gray/60 relative overflow-hidden">
        {/* Aurora ambient background */}
        <AuroraBackground />
        {/* Dynamic blueprint dot grid in background */}
        <div className="absolute inset-0 bg-dot-grid opacity-[0.02] pointer-events-none" />

        {/* Fine architectural layout lines */}
        <div className="absolute top-0 bottom-0 left-[8%] w-[1px] bg-brand-light-gray/25 pointer-events-none hidden lg:block" />
        <div className="absolute top-0 bottom-0 right-[8%] w-[1px] bg-brand-light-gray/25 pointer-events-none hidden lg:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-start"
            >
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
                BIENVENUE À SIPPEC
              </span>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[0.95] text-brand-ink uppercase tracking-tight mb-6">
                <WordReveal as="span" className="block">LE PARTENAIRE QUE LES</WordReveal>
                <br />
                <WordReveal
                  as="span"
                  className={`block transition-colors duration-500 ${activeDiv === 'plasturgie' ? 'text-brand-blue' : 'text-brand-orange'}`}
                >
                  PROFESSIONNELS PRÉFÈRENT.
                </WordReveal>
              </h2>

              <div className={`font-sans text-brand-steel text-sm sm:text-base leading-relaxed space-y-4 max-w-2xl border-l-[3px] transition-colors duration-500 pl-6 mb-8 ${activeDiv === 'plasturgie' ? 'border-brand-cyan/70' : 'border-brand-orange/70'
                }`}>
                <p>
                  Depuis plus de 15 ans, nous cultivons l'ambition d'être votre partenaire de choix dans tous vos projets dans le secteur de la construction depuis la fondation à la finition.
                </p>
                <p>
                  Nous concevons des solutions innovantes pour la
                  <span className={`transition-colors duration-500 font-semibold ${activeDiv === 'plasturgie' ? 'text-brand-blue' : ''}`}> gestion de l'eau, l'électricité et les Télécoms (Plasturgie)</span>
                  , ainsi que des
                  <span className={`transition-colors duration-500 font-semibold ${activeDiv === 'peinture' ? 'text-brand-orange' : ''}`}> formulations de peintures de haute technicité (Peintures Maestria)</span>
                  . La qualité est pour nous un engagement de tous les instants.
                </p>
              </div>

              <Magnetic strength={0.3}>
                <Link
                  href="/a-propos"
                  className={`btn-glow group inline-flex items-center gap-6 text-white font-sans text-xs font-semibold px-8 py-4 transition-all duration-500 shadow-sm border ${activeDiv === 'plasturgie'
                      ? 'bg-brand-blue border-brand-blue hover:bg-brand-cyan hover:border-brand-cyan'
                      : 'bg-brand-orange border-brand-orange hover:bg-brand-orange/90 hover:border-brand-orange/90'
                    }`}
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Magnetic>
            </motion.div>

            {/* Right Column - Interactive Expanding Accordion Slider */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="lg:col-span-7 flex flex-row gap-4 h-[380px] sm:h-[460px] lg:h-[500px] w-full"
            >
              {/* Plasturgie Division Card */}
              <div
                onMouseEnter={() => setActiveDiv('plasturgie')}
                onClick={() => setActiveDiv('plasturgie')}
                className={`relative overflow-hidden border border-brand-light-gray bg-brand-concrete shadow-md flex flex-col justify-end cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeDiv === 'plasturgie'
                    ? 'flex-[2.8] md:flex-[3.5] border-brand-cyan/40'
                    : 'flex-[1] opacity-60 hover:opacity-90 border-transparent'
                  }`}
              >
                {/* Image background */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src="/sippec-about-plasturgie-parte.jpg"
                    alt="SIPPEC Plasturgie & Tubes"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1000ms] ease-out ${activeDiv === 'plasturgie' ? 'scale-105' : 'scale-100 blur-[1px]'
                      }`}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  {/* Soft gradient wash */}
                  <div className={`absolute inset-0 transition-opacity duration-500 pointer-events-none bg-gradient-to-t from-brand-ink via-brand-ink/40 to-transparent ${activeDiv === 'plasturgie' ? 'opacity-85' : 'opacity-95'
                    }`} />

                  {/* Additional dark overlay for inactive state */}
                  <div className={`absolute inset-0 bg-brand-dark-navy/35 transition-opacity duration-500 pointer-events-none ${activeDiv === 'plasturgie' ? 'opacity-0' : 'opacity-100'
                    }`} />
                </div>

                {/* Inactive Vertical Title */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center p-4 select-none transition-all duration-500 ${activeDiv !== 'plasturgie' ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                >
                  <span className="font-condensed text-[9px] font-bold text-brand-cyan tracking-widest uppercase mb-6">
                    DIV 01
                  </span>
                  <span className="font-display text-lg sm:text-2xl text-white tracking-widest uppercase -rotate-90 origin-center whitespace-nowrap">
                    PLASTURGIE
                  </span>
                </div>

                {/* Active Horizontal Title & Subtitle */}
                <div
                  className={`absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 transition-all duration-500 transform ${activeDiv === 'plasturgie' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
                >
                  <span className="font-condensed text-[10px] font-bold text-brand-cyan uppercase tracking-widest block mb-2">
                    DIVISION 01
                  </span>
                  <h4 className="font-display text-2xl sm:text-4xl text-white uppercase tracking-wider leading-none mb-3">
                    PLASTURGIE
                  </h4>
                  <p className="font-sans text-white/85 text-xs max-w-md mb-5 leading-relaxed hidden sm:block">
                    Tubes PVC et PEHD de haute qualité pour la gestion de l'eau, l'assainissement et les réseaux.
                  </p>
                  <Link
                    href="/catalogue?categorie=plasturgie"
                    className="inline-flex items-center gap-2 font-condensed font-black tracking-widest text-[10px] uppercase text-brand-cyan hover:text-white transition-colors"
                  >
                    <span>Découvrir la gamme</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Decorative border highlight */}
                <span className={`absolute inset-x-0 bottom-0 h-1.5 bg-brand-cyan transition-transform duration-500 origin-left ${activeDiv === 'plasturgie' ? 'scale-x-100' : 'scale-x-0'
                  }`} />
              </div>

              {/* Peinture Division Card */}
              <div
                onMouseEnter={() => setActiveDiv('peinture')}
                onClick={() => setActiveDiv('peinture')}
                className={`relative overflow-hidden border border-brand-light-gray bg-brand-concrete shadow-md flex flex-col justify-end cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeDiv === 'peinture'
                    ? 'flex-[2.8] md:flex-[3.5] border-brand-orange/40'
                    : 'flex-[1] opacity-60 hover:opacity-90 border-transparent'
                  }`}
              >
                {/* Image background */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src="/sippec-about-peinture.jpg"
                    alt="Peintures Maestria & SIPPEC"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1000ms] ease-out ${activeDiv === 'peinture' ? 'scale-105' : 'scale-100 blur-[1px]'
                      }`}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  {/* Soft gradient wash */}
                  <div className={`absolute inset-0 transition-opacity duration-500 pointer-events-none bg-gradient-to-t from-brand-ink via-brand-ink/40 to-transparent ${activeDiv === 'peinture' ? 'opacity-85' : 'opacity-95'
                    }`} />

                  {/* Additional dark overlay for inactive state */}
                  <div className={`absolute inset-0 bg-brand-dark-navy/35 transition-opacity duration-500 pointer-events-none ${activeDiv === 'peinture' ? 'opacity-0' : 'opacity-100'
                    }`} />
                </div>

                {/* Inactive Vertical Title */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center p-4 select-none transition-all duration-500 ${activeDiv !== 'peinture' ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                >
                  <span className="font-condensed text-[9px] font-bold text-brand-orange tracking-widest uppercase mb-6">
                    DIV 02
                  </span>
                  <span className="font-display text-lg sm:text-2xl text-white tracking-widest uppercase -rotate-90 origin-center whitespace-nowrap">
                    PEINTURE
                  </span>
                </div>

                {/* Active Horizontal Title & Subtitle */}
                <div
                  className={`absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 transition-all duration-500 transform ${activeDiv === 'peinture' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
                >
                  <span className="font-condensed text-[10px] font-bold text-brand-orange uppercase tracking-widest block mb-2">
                    DIVISION 02
                  </span>
                  <h4 className="font-display text-2xl sm:text-4xl text-white uppercase tracking-wider leading-none mb-3">
                    PEINTURE
                  </h4>
                  <p className="font-sans text-white/85 text-xs max-w-md mb-5 leading-relaxed hidden sm:block">
                    Formulations de peintures haute performance (Royal, Champion) adaptées aux contraintes ouest-africaines.
                  </p>
                  <Link
                    href="/catalogue?categorie=peinture"
                    className="inline-flex items-center gap-2 font-condensed font-black tracking-widest text-[10px] uppercase text-brand-orange hover:text-white transition-colors"
                  >
                    <span>Découvrir la gamme</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Decorative border highlight */}
                <span className={`absolute inset-x-0 bottom-0 h-1.5 bg-brand-orange transition-transform duration-500 origin-left ${activeDiv === 'peinture' ? 'scale-x-100' : 'scale-x-0'
                  }`} />
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* Univers Division (Dark Section) */}
      <UniversSection />

      {/* ── 3. SOLUTIONS DE CHANTIER (BLUEPRINT GRAPHICS) ─────────────────── */}
      <section className="py-32 bg-brand-concrete border-b border-brand-light-gray relative">
        {/* Dynamic Blueprint Background */}
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />

        {/* Architectural grid line rulers */}
        <div className="absolute top-0 bottom-0 left-[8%] w-[1px] bg-brand-light-gray/30 pointer-events-none hidden lg:block" />
        <div className="absolute top-0 bottom-0 right-[8%] w-[1px] bg-brand-light-gray/30 pointer-events-none hidden lg:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row items-baseline justify-between mb-20 pb-6 border-b border-brand-light-gray/80 relative"
          >
            <div>
              <span className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                GRID COORDINATES // SEGMENT 01
              </span>
              <h2 className="font-display text-5xl md:text-6xl tracking-wide uppercase text-brand-ink">
                <WordReveal as="span">NOS SOLUTIONS TECHNIQUES</WordReveal>
              </h2>
            </div>

            <Link
              href="/catalogue"
              className="mt-6 md:mt-0 group inline-flex items-center gap-4 font-condensed font-black tracking-widest text-[12px] uppercase text-brand-blue hover:text-brand-cyan transition-colors"
            >
              <span>Voir toutes les solutions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>

            {/* Technical scale labeling */}
            <div className="absolute -bottom-2.5 right-0 bg-brand-concrete px-2 font-mono text-[8px] text-brand-steel/50 uppercase tracking-widest hidden md:block">
              SCALE: 1:100 // GRID SYSTEM
            </div>
          </motion.div>

          {/* Blueprint interactive solutions cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {solutionsAccueil.map((sol) => (
              <SolutionCard key={sol.num} sol={sol} cardVariants={cardVariants} />
            ))}
          </motion.div>

        </div>
      </section>

      {/* ── 4. NOS PRODUITS PHARES ────────────────────────────────────────── */}
      <section className="py-32 bg-white border-b border-brand-light-gray/60 relative">
        <div className="absolute top-0 bottom-0 left-[8%] w-[1px] bg-brand-light-gray/30 pointer-events-none hidden lg:block" />
        <div className="absolute top-0 bottom-0 right-[8%] w-[1px] bg-brand-light-gray/30 pointer-events-none hidden lg:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row items-baseline justify-between mb-20 pb-6 border-b border-brand-light-gray/80 relative"
          >
            <div>
              <span className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                PRODUCTS METRICS // SEGMENT 02
              </span>
              <h2 className="font-display text-5xl md:text-6xl tracking-wide uppercase text-brand-ink">
                NOS PRODUITS PHARES
              </h2>
            </div>

            <Link
              href="/catalogue"
              className="mt-6 md:mt-0 group inline-flex items-center gap-4 font-condensed font-black tracking-widest text-[12px] uppercase text-brand-blue hover:text-brand-cyan transition-colors"
            >
              <span>Catalogue général</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>

            <div className="absolute -bottom-2.5 right-0 bg-white px-2 font-mono text-[8px] text-brand-steel/50 uppercase tracking-widest hidden md:block">
              TOTAL_REFS // ACTIVE_DB
            </div>
          </motion.div>

          {/* Products Cards with blueprint reveals */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {produitsVedettes.map((produit) => (
              <motion.div
                key={produit.id}
                variants={cardVariants}
                className="relative group"
              >
                <ProductCard produit={produit as any} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 5. POURQUOI SIPPEC (DARK SCHEMATIC BOARD) ─────────────────────── */}
      <section className="py-32 bg-brand-ink text-brand-concrete bg-dot-grid-white border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="grid lg:grid-cols-12 gap-16 items-start">

            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-24"
            >
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                COMPANY STATEMENT // REF_15Y
              </span>

              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide uppercase leading-[0.95] text-white mb-6">
                PLUS DE 15 ANS <br />
                <span className="text-outline-white">D'ENGAGEMENT HUMAIN & PRO</span>
              </h2>

              <p className="font-sans text-brand-concrete/70 text-sm sm:text-base leading-relaxed mb-10 border-l border-brand-cyan/60 pl-6">
                Du plus grand ouvrage d'art public aux finitions délicates de votre foyer familial, nous mettons notre expertise industrielle au service de votre sérénité. Nous concevons chaque produit avec l'exigence qu'impose la protection de vos structures et de vos vies.
              </p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/a-propos"
                  className="group inline-flex items-center justify-between gap-6 border border-white/15 hover:border-brand-cyan px-8 py-4.5 font-condensed font-black uppercase tracking-widest text-xs transition-colors hover:bg-brand-cyan text-white shadow-md bg-white/5"
                >
                  <span>Découvrir l'histoire</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Column - Custom Industrial dials on hover */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-7 grid sm:grid-cols-2 gap-6"
            >
              {valeurs.map((v, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ y: -6, borderColor: '#00a8e6' }}
                  className="bg-brand-dark-navy border border-white/10 p-8 hover:border-brand-cyan transition-colors duration-300 flex flex-col justify-between h-[280px] relative group overflow-hidden"
                >
                  {/* Glowing custom background circle on hover */}
                  <span className="absolute -bottom-16 -right-16 w-32 h-32 bg-brand-cyan/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div>
                    <div className="mb-6 flex justify-between items-center">
                      {/* Rotating industrial dials on hover */}
                      <div className="w-12 h-12 border border-white/10 group-hover:border-brand-cyan flex items-center justify-center text-brand-cyan relative overflow-hidden bg-white/5">
                        <div className="absolute inset-0 border-t border-r border-brand-cyan opacity-0 group-hover:opacity-100 animate-spin" style={{ animationDuration: '4s' }} />
                        {v.icon}
                      </div>
                      <span className="font-display text-4xl text-outline-white select-none opacity-20">
                        {`0${i + 1}`}
                      </span>
                    </div>
                    <h3 className="font-display text-xl text-white tracking-wider uppercase mb-3">
                      {v.titre}
                    </h3>
                    <p className="font-sans text-brand-concrete/60 text-xs leading-relaxed">
                      {v.desc}
                    </p>
                  </div>

                  <div className="font-mono text-[8px] text-white/30 uppercase tracking-widest mt-4">
                    VAL_JALON // 2026_COOP
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>

        </div>
      </section>

      {/* ── 6. CALCULATEUR CTA BANNER (PULSING INTERACTIVE ELEMENTS) ──────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="py-24 bg-gradient-to-r from-brand-blue via-brand-cyan-vibrant to-brand-cyan text-white relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 bottom-0 left-[15%] w-[1px] bg-white/5 pointer-events-none" />
        <div className="absolute top-0 bottom-0 left-[85%] w-[1px] bg-white/5 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div className="max-w-2xl border-l-4 border-white pl-6 py-2">
              <span className="font-condensed text-[11px] font-black tracking-widest text-white/90 uppercase block mb-1">
                OUTILS TECHNIQUES DE CHANTIER
              </span>
              <h2 className="font-display text-4xl sm:text-5xl tracking-wide uppercase leading-[0.95] mb-4 text-white">
                ESTIMEZ VOS BESOINS EN MATIÈRE
              </h2>
              <p className="font-sans text-white/80 text-sm leading-relaxed">
                Peinture ou Plasturgie ? Évitez le gaspillage. Calculez les volumes précis de peinture pour vos façades, ou le métrage exact de tubes PVC et PE nécessaires pour vos réseaux d'adduction et d'évacuation.
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/calculateur"
                className="inline-flex items-center justify-between gap-8 bg-white text-brand-blue font-condensed font-black tracking-widest uppercase text-sm px-8 py-5 hover:bg-brand-ink hover:text-white transition-colors duration-300 rounded-none shadow-2xl border border-white shrink-0"
              >
                <span>Calculer mes besoins</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

          </div>
        </div>
      </motion.section>

    </main>
  )
}
