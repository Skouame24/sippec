'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Star, Shield, Zap, Users, Paintbrush, Calculator } from 'lucide-react'
import produits from '@/data/produits.json'
import ProductCard from '@/components/ProductCard'
import ScrollReveal from '@/components/ScrollReveal'

const values = [
  { icon: <Star className="w-5 h-5 text-brand-orange" />, titre: 'FORMULATION CERTIFIÉE', desc: 'Des composants sélectionnés pour résister aux contraintes d\'Afrique de l\'Ouest : humidité élevée et UV intenses.' },
  { icon: <Shield className="w-5 h-5 text-brand-orange" />, titre: 'DURABILITÉ MAXIMALE', desc: 'Chaque formulation subit des tests rigoureux d\'abrasion et de lavabilité validés dans nos laboratoires.' },
  { icon: <Zap className="w-5 h-5 text-brand-orange" />, titre: 'COULEURS PRÉCISES', desc: 'Une constance absolue des teintes d\'un lot à l\'autre grâce à nos systèmes de dosage automatisés.' },
  { icon: <Users className="w-5 h-5 text-brand-orange" />, titre: 'FORMATION ARTISANS', desc: 'Sippec Académie forme gratuitement les compagnons peintres aux techniques d\'application modernes.' },
]

const solutionsPeinture = [
  {
    num: '01',
    label: 'TRAITEMENT DE SURFACE',
    desc: 'Enduits de lissage et impressions pour préparer vos supports et garantir l\'accroche.',
    url: '/catalogue?categorie=peinture&sous=traitement-surface'
  },
  {
    num: '02',
    label: 'DÉCORATION & FINITION',
    desc: 'Peintures vinyliques et glycérophtaliques de finition mate, satinée ou brillante.',
    url: '/catalogue?categorie=peinture&sous=revetement-interieur'
  },
  {
    num: '03',
    label: 'REVÊTEMENT DE FAÇADE',
    desc: 'Peintures acryliques extérieures et enduits décoratifs (Graffiato) résistants aux UV.',
    url: '/catalogue?categorie=peinture&sous=revetement-exterieur'
  },
  {
    num: '04',
    label: 'ANTICORROSION & INDUSTRIE',
    desc: 'Primaires antirouille (P77) et laques protectrices pour métaux et structures.',
    url: '/catalogue?categorie=peinture&sous=anticorrosion'
  }
]

const colorOptions = [
  { name: 'Blanc Pur Royal', hex: '#FFFFFF', ref: 'RY.001 // MAT', desc: 'Sensation d\'espace et luminosité maximale.' },
  { name: 'Ivoire Doux', hex: '#FDF6E2', ref: 'RY.012 // SATIN', desc: 'Une ambiance chaleureuse et enveloppante.' },
  { name: 'Sable du Sahara', hex: '#EAE0C8', ref: 'RY.088 // MAT', desc: 'Élégance minérale naturelle intemporelle.' },
  { name: 'Bleu Outremer Maestria', hex: '#005081', ref: 'MA.104 // GLOSS', desc: 'Un bleu de caractère profond et structurant.' },
  { name: 'Orange Signalétique', hex: '#E8521A', ref: 'MA.045 // SATIN', desc: 'Une énergie chaleureuse vibrante contemporaine.' }
]

export default function PeinturesPage() {
  const paintProducts = produits.filter(p => p.categorie === 'peinture')
  const [activeSlide, setActiveSlide] = useState(0)

  // Interactive Paint Lab States
  const [selectedColor, setSelectedColor] = useState(colorOptions[2])

  const slides = [
    { bg: '/slide-royal-hero.jpg', title: 'Peintures Royal©', sub: 'Finition mate et satinée haut de gamme pour des intérieurs raffinés.' },
    { bg: '/slide-champion-hero.jpg', title: 'Gamme Champion©', sub: 'Le rapport qualité-prix de référence pour les professionnels.' }
  ]

  return (
    <main className="bg-white min-h-screen text-brand-ink">
      
      {/* ── 1. HERO SLIDESHOW ─────────────────────────────────────────────── */}
      <section className="relative h-[85vh] bg-[#051124] overflow-hidden">
        {/* Dynamic Background Slide */}
        <div className="absolute inset-0">
          <img 
            src={slides[activeSlide].bg} 
            alt={slides[activeSlide].title} 
            className="w-full h-full object-cover opacity-60 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="max-w-2xl pt-16">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
              DIVISION PEINTURE & CHIMIE
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase leading-none mb-6">
              {slides[activeSlide].title}
            </h1>
            <p className="font-sans text-white/80 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
              {slides[activeSlide].sub}
            </p>
            <div className="flex gap-4">
              <Link 
                href="/catalogue?categorie=peinture" 
                className="bg-brand-orange hover:bg-brand-orange/95 text-white font-sans text-xs font-semibold px-6 py-3.5 transition-colors"
              >
                Consulter le catalogue Peinture
              </Link>
              <Link 
                href="/simulateur" 
                className="border border-white/20 hover:border-white text-white font-sans text-xs font-semibold px-6 py-3.5 bg-white/5 transition-colors"
              >
                Simulateur de teintes
              </Link>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-8 flex gap-3 z-20">
            {slides.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`w-10 h-1 transition-all duration-300 ${activeSlide === idx ? 'bg-brand-orange' : 'bg-white/35'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. WELCOME PRESENTATION ───────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
                  L'EXCELLENCE CHIMIQUE
                </span>
                <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-brand-ink mb-6">
                  LE PARTENAIRE DES <span className="text-brand-orange">GRANDS CHANTIERS.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-6">
                  Depuis plus de 15 ans, SIPPEC formule en Côte d'Ivoire des solutions de peinture adaptées aux exigences des particuliers et des professionnels du bâtiment.
                </p>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-8">
                  Des enduits de préparation aux finitions haut de gamme Royal, en passant par les revêtements extérieurs Graffiato et les primaires techniques antirouille Maestria, nous vous garantissons une tenue irréprochable et un rendu parfait.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="flex gap-4">
                  <Link href="/a-propos" className="group inline-flex items-center gap-2 font-sans text-xs font-bold text-brand-blue hover:text-brand-orange transition-colors">
                    <span>Notre histoire et savoir-faire</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal delay={0.2} yOffset={30}>
                <div className="aspect-[4/3] bg-brand-concrete border border-brand-light-gray overflow-hidden">
                  <img 
                    src="/sippec-about-peinture.jpg" 
                    alt="Usine de peinture SIPPEC Abidjan" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2.5. INTERACTIVE HARMONY LAB ─────────────────────────────────── */}
      <section className="py-24 bg-brand-concrete border-t border-brand-light-gray/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Color Selection */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-1">
                  STUDIO HARMONIE INTERACTIF
                </span>
                <h3 className="font-display text-4xl uppercase text-brand-ink mb-4">
                  ESSAYEZ NOS COULEURS EN UN CLIC
                </h3>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-8">
                  Sélectionnez une teinte dans notre nuancier signature ci-dessous pour voir instantanément son rendu sur le mur de démonstration interactif.
                </p>
              </ScrollReveal>

              {/* Color Grid Selector */}
              <ScrollReveal delay={0.1}>
                <div className="grid grid-cols-5 gap-3 mb-6">
                  {colorOptions.map((color, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(color)}
                      className={`aspect-square border p-0.5 transition-all duration-300 relative ${
                        selectedColor.hex === color.hex 
                          ? 'border-brand-ink scale-110 shadow-md' 
                          : 'border-brand-light-gray/80 hover:border-brand-steel hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor.hex === color.hex && (
                        <span className={`absolute inset-0.5 border ${
                          color.hex === '#FFFFFF' || color.hex === '#FDF6E2' ? 'border-brand-ink/40' : 'border-white/50'
                        }`} />
                      )}
                    </button>
                  ))}
                </div>
              </ScrollReveal>

              {/* Selected Color Details Panel */}
              <ScrollReveal delay={0.2}>
                <div className="bg-white border border-brand-light-gray p-6">
                  <span className="font-condensed text-[9px] font-bold text-brand-orange tracking-widest block uppercase mb-1">
                    COULEUR ACTIVE
                  </span>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="font-display text-xl uppercase text-brand-ink">{selectedColor.name}</span>
                    <span className="font-mono text-xs text-brand-steel/70">{selectedColor.ref}</span>
                  </div>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">{selectedColor.desc}</p>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Visualizer SVG Room */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <ScrollReveal delay={0.15} yOffset={30} className="w-full">
                <div className="w-full bg-white border border-brand-light-gray p-8 aspect-video flex items-center justify-center relative shadow-sm overflow-hidden">
                  
                  {/* SVG Living Room Representation */}
                  <svg viewBox="0 0 800 450" className="w-full h-full stroke-[1.5] stroke-brand-ink fill-none">
                    {/* Ceiling */}
                    <polygon points="100,50 700,50 600,100 200,100" className="fill-[#f8f9fa]" />
                    
                    {/* Floor */}
                    <polygon points="200,350 600,350 700,400 100,400" className="fill-[#e9ecef]" />
                    
                    {/* Left Wall */}
                    <polygon points="100,50 200,100 200,350 100,400" className="fill-[#ebebeb]" />
                    
                    {/* Back Wall (Interactive Color Wall) */}
                    <polygon 
                      points="200,100 600,100 600,350 200,350" 
                      className="transition-colors duration-500"
                      style={{ fill: selectedColor.hex }}
                    />

                    {/* Right Wall */}
                    <polygon points="600,100 700,50 700,400 600,350" className="fill-[#e3e3e3]" />

                    {/* Window outline on left wall */}
                    <polygon points="130,120 180,140 180,310 130,290" className="fill-[#ffffff]/35" />
                    
                    {/* Sofa illustration in foreground */}
                    <rect x="280" y="240" width="240" height="90" rx="8" className="fill-white stroke-brand-ink shadow-sm" />
                    <rect x="300" y="260" width="200" height="60" rx="4" className="fill-brand-concrete stroke-brand-ink" />
                    {/* Sofa Armrests */}
                    <rect x="260" y="260" width="20" height="60" rx="4" className="fill-brand-concrete stroke-brand-ink" />
                    <rect x="520" y="260" width="20" height="60" rx="4" className="fill-brand-concrete stroke-brand-ink" />

                    {/* Plant decoration */}
                    <circle cx="230" cy="320" r="14" className="fill-white stroke-brand-ink" />
                    <path d="M230,306 Q215,275 220,250 M230,306 Q245,275 240,250" className="stroke-brand-orange" />
                  </svg>

                  <div className="absolute top-4 left-4 font-mono text-[8px] text-brand-steel/50 uppercase">
                    Aperçu de Teinte Interactif
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. SOLUTIONS TECHNIQUE DE PEINTURE ────────────────────────────── */}
      <section className="py-28 bg-brand-concrete border-t border-b border-brand-light-gray/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <ScrollReveal>
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
                UNITÉS D'APPLICATIONS
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase text-brand-ink">
                NOS SOLUTIONS PEINTURE
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutionsPeinture.map((sol, i) => (
              <ScrollReveal key={i} delay={i * 0.08} className="h-full">
                <div 
                  className="bg-white border border-brand-light-gray p-8 flex flex-col justify-between h-[280px] shadow-sm hover:border-brand-orange transition-all duration-300 group"
                >
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="w-10 h-10 border border-brand-light-gray flex items-center justify-center bg-brand-concrete text-brand-orange font-condensed font-black">
                        {sol.num}
                      </span>
                      <Paintbrush className="w-5 h-5 text-brand-steel/40 group-hover:text-brand-orange transition-colors" />
                    </div>
                    <h3 className="font-display text-lg text-brand-ink uppercase mb-2 group-hover:text-brand-orange transition-colors">
                      {sol.label}
                    </h3>
                    <p className="font-sans text-brand-steel text-xs leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-brand-light-gray/50">
                    <Link 
                      href={sol.url} 
                      className="inline-flex items-center justify-between w-full text-[10px] font-condensed font-black tracking-widest text-brand-blue hover:text-brand-orange transition-colors uppercase"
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

      {/* ── 4. PEINTURE PRODUCTS SELECTION ────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-16">
            <ScrollReveal>
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
                NOTRE CATALOGUE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase text-brand-ink">
                PRODUITS PHARES
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <Link 
                href="/catalogue?categorie=peinture" 
                className="group inline-flex items-center gap-2 font-sans text-xs font-bold text-brand-blue hover:text-brand-orange transition-colors mt-4 md:mt-0"
              >
                <span>Voir toute la gamme Peinture</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paintProducts.slice(0, 4).map((produit, i) => (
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
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
                  LES GAGES DE QUALITÉ
                </span>
                <h2 className="font-display text-5xl sm:text-6xl tracking-wide uppercase leading-none mb-6">
                  PLUS DE 15 ANS <br />
                  <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>D'ENGAGEMENT</span>
                </h2>
                <p className="font-sans text-white/70 text-sm leading-relaxed mb-8 max-w-md">
                  De la formulation à l'application, nous œuvrons chaque jour pour fournir des finitions impeccables et durables qui protègent votre patrimoine.
                </p>
                <Link 
                  href="/garanties" 
                  className="inline-flex items-center gap-2 border border-white/10 hover:border-brand-orange px-6 py-3 text-xs font-condensed font-black uppercase tracking-wider transition-colors hover:bg-brand-orange"
                >
                  Découvrir nos garanties
                </Link>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {values.map((val, i) => (
                <ScrollReveal key={i} delay={i * 0.1} className="h-full">
                  <div 
                    className="bg-[#051124] border border-white/5 p-8 flex flex-col justify-between h-[250px] hover:border-brand-orange transition-colors duration-300"
                  >
                    <div>
                      <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-brand-orange bg-white/5 mb-6">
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

      {/* ── 6. CALCULATOR CTA ─────────────────────────────────────────────── */}
      <section className="py-20 bg-brand-orange text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl">
                <span className="font-condensed text-[10px] font-bold text-white/80 tracking-widest block uppercase mb-1">
                  OUTILS D'ESTIMATION
                </span>
                <h2 className="font-display text-3xl sm:text-4xl uppercase mb-3">
                  CALCULEZ VOS BESOINS EN PEINTURE
                </h2>
                <p className="font-sans text-white/95 text-xs sm:text-sm leading-relaxed">
                  Utilisez notre outil en ligne pour évaluer le litrage de peinture nécessaire à votre projet de décoration en fonction des dimensions réelles de vos pièces.
                </p>
              </div>
              <Link 
                href="/calculateur" 
                className="inline-flex items-center gap-3 bg-white text-brand-orange font-sans text-xs font-semibold px-6 py-3.5 hover:bg-[#0b1523] hover:text-white transition-colors border border-white shrink-0 self-start lg:self-center"
              >
                <span>Accéder au calculateur peinture</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </main>
  )
}
