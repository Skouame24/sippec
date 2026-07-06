'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Star, Shield, Zap, Users, Pipette } from 'lucide-react'
import produits from '@/data/produits.json'
import ProductCard from '@/components/ProductCard'
import ScrollReveal from '@/components/ScrollReveal'

const valuesPlasturgie = [
  { icon: <Star className="w-5 h-5 text-brand-cyan" />, titre: 'CERTIFICATION ACS', desc: 'Nos tubes et cuves sont certifiés conformes pour le contact avec l\'eau destinée à la consommation humaine.' },
  { icon: <Shield className="w-5 h-5 text-brand-cyan" />, titre: 'RESISTANCE EXTRÊME', desc: 'Tests de pression hydrostatique et de résistance aux chocs effectués en laboratoire sur chaque lot.' },
  { icon: <Zap className="w-5 h-5 text-brand-cyan" />, titre: 'MATIÈRE PREMIÈRE VIERGE', desc: 'Nous utilisons uniquement des résines de polyéthylène et PVC vierges de haute qualité (pas de plastique recyclé dégradé).' },
  { icon: <Users className="w-5 h-5 text-brand-cyan" />, titre: 'CONFORMITÉ ISO & NF', desc: 'Canalisations extrudées selon les standards internationaux ISO 4422, ISO 4427 et EN 1452.' },
]

const solutionsPlasturgie = [
  {
    num: '01',
    label: "ADDUCTION D'EAU POTABLE",
    desc: 'Tubes PVC pression et PEHD flexibles pour l\'acheminement sécurisé de l\'eau potable.',
    url: '/catalogue?categorie=plasturgie&sous=gestion-eau'
  },
  {
    num: '02',
    label: 'ASSAINISSEMENT & ÉVACUATION',
    desc: 'Tubes PVC rigides pour les réseaux d\'assainissement, eaux pluviales et eaux usées.',
    url: '/catalogue?categorie=plasturgie&sous=gestion-eau'
  },
  {
    num: '03',
    label: "CUVE & STOCKAGE D'EAU",
    desc: 'Réservoirs rotomoulés Roto Cuve de 200L à 5000L stabilisés UV de qualité alimentaire.',
    url: '/catalogue?categorie=plasturgie&sous=stockage-eau'
  },
  {
    num: '04',
    label: 'RÉSEAUX SECS & IRRIGATIONS',
    desc: 'Gaines et conduits de protection des câbles électriques et de télécommunication.',
    url: '/catalogue?categorie=plasturgie&sous=gestion-eau'
  }
]

const tankOptions = [
  { capacity: '500 Litres', height: '1.10 m', diameter: '0.85 m', usage: 'Usage domestique, petites habitations ou forages légers.', scale: { w: 0.65, h: 0.55 }, tag: 'Forage individuel' },
  { capacity: '1000 Litres', height: '1.45 m', diameter: '1.05 m', usage: 'Résidence principale moyenne (famille de 4-5 personnes).', scale: { w: 0.78, h: 0.72 }, tag: 'Le plus populaire' },
  { capacity: '2000 Litres', height: '1.85 m', diameter: '1.30 m', usage: 'Grande résidence, maraîchage, ou stockage agricole d\'appoint.', scale: { w: 0.92, h: 0.88 }, tag: 'Recommandé villas' },
  { capacity: '5000 Litres', height: '2.40 m', diameter: '1.80 m', usage: 'Usage industriel, chantiers BTP, ou alimentation communautaire.', scale: { w: 1.15, h: 1.12 }, tag: 'Haute capacité B2B' }
]

export default function PlasturgiePage() {
  const plasticProducts = produits.filter(p => p.categorie === 'plasturgie')

  // Interactive Tank Visualizer States
  const [selectedTank, setSelectedTank] = useState(tankOptions[1])

  return (
    <main className="bg-white min-h-screen text-brand-ink">
      
      {/* ── 1. HERO BANNER ────────────────────────────────────────────────── */}
      <section className="relative h-[80vh] bg-[#051124] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/slide-gouassou-hero-2.jpg" 
            alt="SIPPEC Plasturgie Tubes PVC" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="max-w-2xl pt-16">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
              DIVISION PLASTURGIE & HYDRAULIQUE
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase leading-none mb-6">
              TUBES PVC / PE &<br />CUVES ROTO
            </h1>
            <p className="font-sans text-white/80 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
              Systèmes de canalisations sous pression et réservoirs de stockage de qualité alimentaire certifiés ACS.
            </p>
            <div className="flex gap-4">
              <Link 
                href="/catalogue?categorie=plasturgie" 
                className="bg-brand-blue hover:bg-brand-cyan hover:text-white text-white font-sans text-xs font-semibold px-6 py-3.5 transition-colors"
              >
                Consulter le catalogue Plasturgie
              </Link>
              <Link 
                href="/garanties" 
                className="border border-white/20 hover:border-white text-white font-sans text-xs font-semibold px-6 py-3.5 bg-white/5 transition-colors"
              >
                Certifications R&D
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WELCOME PRESENTATION ───────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 lg:order-2">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                  TRANSFORMATION DU PLASTIQUE
                </span>
                <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-brand-ink mb-6">
                  LA SÉCURITÉ DE VOS <span className="text-brand-blue">RÉSEAUX & LIQUIDES.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-6">
                  Depuis sa création en 2011, SIPPEC est devenue une référence industrielle incontournable en Côte d'Ivoire et dans la sous-région pour l'extrusion de tubes PVC et PEHD.
                </p>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-8">
                  Grâce à un parc machine moderne et des contrôles réguliers, nos canalisations garantissent une résistance mécanique maximale et un écoulement parfait, évitant ainsi les fuites et la pollution des sols.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="flex gap-4">
                  <Link href="/a-propos" className="group inline-flex items-center gap-2 font-sans text-xs font-bold text-brand-blue hover:text-brand-cyan transition-colors">
                    <span>Nos capacités industrielles</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <ScrollReveal delay={0.15} yOffset={30}>
                <div className="aspect-[4/3] bg-brand-concrete border border-brand-light-gray overflow-hidden">
                  <img 
                    src="/sippec-about-plasturgie.jpg" 
                    alt="Usine d'extrusion PVC SIPPEC" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2.5. INTERACTIVE CUVES SCALER ────────────────────────────────── */}
      <section className="py-24 bg-brand-concrete border-t border-brand-light-gray/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Visualizer SVG */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <ScrollReveal delay={0.1} yOffset={30} className="w-full">
                <div className="w-full bg-white border border-brand-light-gray p-8 aspect-video flex items-end justify-center relative shadow-sm overflow-hidden">
                  
                  {/* SVG Visualizer (Human vs Tank Scale) */}
                  <svg viewBox="0 0 800 400" className="w-full h-[90%] stroke-[1.5] stroke-brand-ink fill-none">
                    {/* Ground Line */}
                    <line x1="50" y1="360" x2="750" y2="360" className="stroke-brand-steel/60" />
                    
                    {/* Human Reference (1.8m height) */}
                    <g transform="translate(150, 0)">
                      <circle cx="50" cy="180" r="15" className="fill-brand-concrete stroke-brand-steel" />
                      <line x1="50" y1="195" x2="50" y2="280" className="stroke-brand-steel" />
                      <line x1="50" y1="210" x2="30" y2="250" className="stroke-brand-steel" />
                      <line x1="50" y1="210" x2="70" y2="250" className="stroke-brand-steel" />
                      <line x1="50" y1="280" x2="35" y2="360" className="stroke-brand-steel" />
                      <line x1="50" y1="280" x2="65" y2="360" className="stroke-brand-steel" />
                      <text x="50" y="150" textAnchor="middle" className="fill-brand-steel font-sans text-[10px]">Silhouette (1.80 m)</text>
                    </g>

                    {/* Water Tank (Roto Cuve) */}
                    <g transform="translate(420, 0)">
                      <g style={{ transform: `scale(${selectedTank.scale.w}, ${selectedTank.scale.h})`, transformOrigin: 'center bottom' }}>
                        <path 
                          d="M -75 -200 L 75 -200 L 75 -10 A 10 10 0 0 1 -75 -10 Z" 
                          className="fill-brand-blue/90 stroke-brand-blue" 
                        />
                        <path 
                          d="M -73 -150 L 73 -150 L 73 -10 A 10 10 0 0 1 -73 -10 Z" 
                          className="fill-brand-cyan/35 stroke-none" 
                        />
                        <rect x="-30" y="-212" width="60" height="12" rx="2" className="fill-brand-blue stroke-brand-blue" />
                        <line x1="-75" y1="-140" x2="75" y2="-140" className="stroke-white/20 stroke-[2]" />
                        <line x1="-75" y1="-90" x2="75" y2="-90" className="stroke-white/20 stroke-[2]" />
                        <line x1="-75" y1="-40" x2="75" y2="-40" className="stroke-white/20 stroke-[2]" />
                      </g>
                      <text x="0" y="150" textAnchor="middle" className="fill-brand-blue font-display text-lg uppercase">ROTO CUVE {selectedTank.capacity}</text>
                    </g>
                  </svg>

                  <div className="absolute top-4 left-4 font-mono text-[8px] text-brand-steel/50 uppercase">
                    Comparateur d'échelle réel
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Interactive details */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-1">
                  AIDE AU CHOIX DE RÉSERVOIRS
                </span>
                <h3 className="font-display text-4xl uppercase text-brand-ink mb-4">
                  COMPAREZ LES CAPACITÉS
                </h3>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-8">
                  Cliquez sur les différentes contenances pour voir les dimensions réelles de nos cuves comparées à une silhouette humaine.
                </p>
              </ScrollReveal>

              {/* Selector buttons */}
              <ScrollReveal delay={0.1}>
                <div className="grid grid-cols-2 gap-3">
                  {tankOptions.map((tank, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedTank(tank)}
                      className={`flex flex-col items-start p-4 border transition-all duration-300 ${
                        selectedTank.capacity === tank.capacity 
                          ? 'border-brand-blue bg-brand-blue/5 shadow-sm' 
                          : 'border-brand-light-gray bg-white hover:border-brand-steel'
                      }`}
                    >
                      <span className="font-condensed text-[9px] font-bold text-brand-cyan tracking-wider uppercase mb-1">{tank.tag}</span>
                      <span className="font-display text-lg text-brand-ink uppercase">{tank.capacity}</span>
                    </button>
                  ))}
                </div>
              </ScrollReveal>

              {/* Selected Tank Details */}
              <ScrollReveal delay={0.2}>
                <div className="bg-white border border-brand-light-gray p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4 border-b border-brand-light-gray/40 pb-3">
                    <div>
                      <span className="font-sans text-brand-steel text-[10px] block">Hauteur :</span>
                      <span className="font-mono font-bold text-brand-ink text-sm">{selectedTank.height}</span>
                    </div>
                    <div>
                      <span className="font-sans text-brand-steel text-[10px] block">Diamètre :</span>
                      <span className="font-mono font-bold text-brand-ink text-sm">{selectedTank.diameter}</span>
                    </div>
                  </div>
                  <div>
                    <span className="font-condensed text-[9px] font-bold text-brand-steel tracking-wider block uppercase mb-1">RECOMMANDATION D'USAGE</span>
                    <p className="font-sans text-brand-steel text-xs leading-relaxed">{selectedTank.usage}</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. SOLUTIONS PLASTURGIE ───────────────────────────────────────── */}
      <section className="py-28 bg-brand-concrete border-t border-b border-brand-light-gray/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <ScrollReveal>
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                UNITÉS D'INJECTION & D'EXTRUSION
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase text-brand-ink">
                NOS SOLUTIONS PLASTURGIE
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutionsPlasturgie.map((sol, i) => (
              <ScrollReveal key={i} delay={i * 0.08} className="h-full">
                <div 
                  className="bg-white border border-brand-light-gray p-8 flex flex-col justify-between h-[280px] shadow-sm hover:border-brand-blue transition-all duration-300 group"
                >
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="w-10 h-10 border border-brand-light-gray flex items-center justify-center bg-brand-concrete text-brand-blue font-condensed font-black">
                        {sol.num}
                      </span>
                      <Pipette className="w-5 h-5 text-brand-steel/40 group-hover:text-brand-blue transition-colors" />
                    </div>
                    <h3 className="font-display text-lg text-brand-ink uppercase mb-2 group-hover:text-brand-blue transition-colors">
                      {sol.label}
                    </h3>
                    <p className="font-sans text-brand-steel text-xs leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-brand-light-gray/50">
                    <Link 
                      href={sol.url} 
                      className="inline-flex items-center justify-between w-full text-[10px] font-condensed font-black tracking-widest text-brand-blue hover:text-brand-cyan transition-colors uppercase"
                    >
                      <span>Découvrir les produits</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PLASTURGIE PRODUCTS SELECTION ──────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-16">
            <ScrollReveal>
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                NOTRE SÉLECTION DE COMPOSANTS
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase text-brand-ink">
                PRODUITS PHARES
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <Link 
                href="/catalogue?categorie=plasturgie" 
                className="group inline-flex items-center gap-2 font-sans text-xs font-bold text-brand-blue hover:text-brand-cyan transition-colors mt-4 md:mt-0"
              >
                <span>Voir toute la gamme Plasturgie</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {plasticProducts.slice(0, 3).map((produit, i) => (
              <ScrollReveal key={produit.id} delay={i * 0.08}>
                <ProductCard produit={produit as any} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. VALUES & COMMITMENTS ────────────────────────────────────────── */}
      <section className="py-28 bg-[#0b1523] text-white border-b border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-24">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                  ASSURANCE ET CERTIFICATIONS
                </span>
                <h2 className="font-display text-5xl sm:text-6xl tracking-wide uppercase leading-none mb-6">
                  LA CONFIANCE DES <br />
                  <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>PARTENAIRES</span>
                </h2>
                <p className="font-sans text-white/70 text-sm leading-relaxed mb-8 max-w-md">
                  Nos lignes de production automatisées et nos processus sous assurance qualité ISO 9001:2015 nous permettent de répondre aux plus hauts standards des concessionnaires d'eau.
                </p>
                <Link 
                  href="/garanties" 
                  className="inline-flex items-center gap-2 border border-white/10 hover:border-brand-cyan px-6 py-3 text-xs font-condensed font-black uppercase tracking-wider transition-colors hover:bg-brand-blue"
                >
                  Consulter les rapports R&D
                </Link>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {valuesPlasturgie.map((val, i) => (
                <ScrollReveal key={i} delay={i * 0.1} className="h-full">
                  <div 
                    className="bg-[#051124] border border-white/5 p-8 flex flex-col justify-between h-[250px] hover:border-brand-cyan transition-colors duration-300"
                  >
                    <div>
                      <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-brand-cyan bg-white/5 mb-6">
                        {val.icon}
                      </div>
                      <h3 className="font-display text-lg text-white uppercase mb-2">
                        {val.titre}
                      </h3>
                      <p className="font-sans text-white/60 text-xs leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. BROCHURES CTA ─────────────────────────────────────────────── */}
      <section className="py-20 bg-brand-blue text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl">
                <span className="font-condensed text-[10px] font-bold text-white/80 tracking-widest block uppercase mb-1">
                  DOCUMENTATION TECHNIQUE
                </span>
                <h2 className="font-display text-3xl sm:text-4xl uppercase mb-3">
                  TÉLÉCHARGEZ NOS BROCHURES TECHNIQUES
                </h2>
                <p className="font-sans text-white/95 text-xs sm:text-sm leading-relaxed">
                  Consultez nos catalogues contenant les dimensions, diamètres nominaux, épaisseurs et pressions nominales de l'ensemble de notre gamme de tubes PVC, PE et accessoires.
                </p>
              </div>
              <Link 
                href="/catalogue" 
                className="inline-flex items-center gap-3 bg-white text-brand-blue font-sans text-xs font-semibold px-6 py-3.5 hover:bg-[#0b1523] hover:text-white transition-colors border border-white shrink-0 self-start lg:self-center"
              >
                <span>Accéder aux brochures</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </main>
  )
}
