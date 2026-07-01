'use client'

import { useState, useEffect, useRef } from 'react'
import { Calculator, RotateCcw, Info, Check, Paintbrush, ChevronLeft, ChevronRight, HelpCircle, AlertTriangle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// List of the 8 official SIPPEC paints from the user screenshots
const productsList = [
  {
    id: 'star-vinylique-mat',
    name: 'Star Vinylique Mat',
    category: 'Intérieur',
    rendement: 7, // m²/kg
    unit: 'KG',
    sizes: [30, 5],
    desc: 'Peinture vinylique mate économique pour plafonds et murs intérieurs.',
    colorTheme: '#EAB308', // Gold/yellow label
    imagePath: '/images/paint/star-vinylique-mat.png'
  },
  {
    id: 'champion-vinylique-mat',
    name: 'Champion Vinylique Mat',
    category: 'Intérieur',
    rendement: 8,
    unit: 'KG',
    sizes: [30, 5],
    desc: 'Peinture vinylique mate de choix pour les chantiers courants en intérieur.',
    colorTheme: '#10B981', // Green label
    imagePath: '/images/paint/champion-vinylique-mat.png'
  },
  {
    id: 'royal-vinylique-mat-int',
    name: 'Royal Vinylique Mat Intérieur',
    category: 'Intérieur',
    rendement: 9,
    unit: 'KG',
    sizes: [30, 5],
    desc: 'Peinture mate premium à haute blancheur pour une finition soignée.',
    colorTheme: '#EF4444', // Red label
    imagePath: '/images/paint/royal-vinylique-mat-int.png'
  },
  {
    id: 'peinture-satinee',
    name: 'Peinture Satinée',
    category: 'Intérieur',
    rendement: 10,
    unit: 'KG',
    sizes: [30, 5],
    desc: 'Peinture satinée de haute qualité offrant un fini soyeux et lessivable.',
    colorTheme: '#005081', // Blue label
    imagePath: '/images/paint/peinture-satinee.png'
  },
  {
    id: 'royal-vinylique-mat-ext',
    name: 'Royal Vinylique Mat Extérieur',
    category: 'Extérieur',
    rendement: 8,
    unit: 'KG',
    sizes: [30, 5],
    desc: 'Peinture mate haut de gamme spécialement formulée pour résister aux intempéries.',
    colorTheme: '#F43F5E', // Rose label
    imagePath: '/images/paint/royal-vinylique-mat-ext.png'
  },
  {
    id: 'champion-vinylique-mat-ext',
    name: 'Champion Vinylique Mat Extérieur',
    category: 'Extérieur',
    rendement: 7.5,
    unit: 'KG',
    sizes: [30, 5],
    desc: 'Peinture extérieure mate pour une protection fiable contre le soleil et la pluie.',
    colorTheme: '#06B6D4', // Cyan label
    imagePath: '/images/paint/champion-vinylique-mat-ext.png'
  },
  {
    id: 'prince-vinylique-int',
    name: 'Prince Vinylique Intérieur',
    category: 'Intérieur',
    rendement: 8,
    unit: 'KG',
    sizes: [30, 5],
    desc: 'Peinture vinylique intérieure offrant un excellent rapport qualité-prix.',
    colorTheme: '#00a8e6', // Cyan/blue label
    imagePath: '/images/paint/prince-vinylique-int.png'
  },
  {
    id: 'royal-glycero-brillant',
    name: 'Royal Glycéro Brillant',
    category: 'Laque (Int / Ext)',
    rendement: 12,
    unit: 'L',
    sizes: [20, 5, 1],
    desc: 'Laque solvantée brillante pour une haute protection du bois et du métal.',
    colorTheme: '#8B5CF6', // Purple label
    imagePath: '/images/paint/royal-glycero-brillant.png'
  }
]

// Custom Paint Bucket Graphic that mimics the look of SIPPEC buckets
function PaintBucketGraphic({ themeColor, name }: { themeColor: string; name: string }) {
  return (
    <div className="relative w-28 h-32 flex items-center justify-center mx-auto my-2 transition-transform duration-500 group-hover:scale-105">
      <svg viewBox="0 0 100 110" className="w-full h-full drop-shadow-md">
        {/* Metal handle */}
        <path d="M 18 36 A 32 32 0 0 1 82 36" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
        {/* Lid */}
        <ellipse cx="50" cy="26" rx="32" ry="7" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1" />
        <ellipse cx="50" cy="24" rx="30" ry="5.5" fill="#f3f4f6" />
        {/* Bucket Body */}
        <path d="M 20 27 L 27 90 C 28 97, 72 97, 73 90 L 80 27 Z" fill="#ffffff" stroke="#e5e7eb" strokeWidth="1.5" />
        {/* Paint band label with theme color */}
        <path d="M 21.5 40 L 22.5 52 Q 50 56, 77.5 52 L 78.5 40 Z" fill={themeColor} />
        {/* Label background */}
        <rect x="27" y="55" width="46" height="26" fill="#f8fafc" rx="1.5" className="stroke-slate-200 stroke-[0.5]" />
        {/* SIPPEC logo print */}
        <text x="50" y="62" textAnchor="middle" fill="#005081" fontSize="7" fontWeight="bold" fontFamily="sans-serif">SIPPEC</text>
        {/* Paint name print */}
        <text x="50" y="71" textAnchor="middle" fill="#1e293b" fontSize="4.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.1">
          {name.length > 15 ? name.substring(0, 15) + '..' : name}
        </text>
        {/* Decorative seal/badge */}
        <circle cx="50" cy="77" r="2.5" fill={themeColor} opacity="0.8" />
        {/* Bottom metal rim */}
        <path d="M 26.5 88 C 35 91, 65 91, 73.5 88" fill="none" stroke="#d1d5db" strokeWidth="1.2" />
      </svg>
    </div>
  )
}

export default function CalculateurPage() {
  const [selectedProduct, setSelectedProduct] = useState(productsList[0])
  const [longueur, setLongueur] = useState('5')
  const [largeur, setLargeur] = useState('4')
  const [hauteur, setHauteur] = useState('2.8')
  const [portes, setPortes] = useState('1')
  const [fenetres, setFenetres] = useState('1')
  const [inclurePlafond, setInclurePlafond] = useState(false)
  const [couches, setCouches] = useState(2)

  // Simulation loading state
  const [isCalculating, setIsCalculating] = useState(false)
  const [showResults, setShowResults] = useState(true)

  // Carousel scroll ref
  const carouselRef = useRef<HTMLDivElement>(null)
  
  // Image error state to handle fallback
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>({})

  const handleImageError = (id: string) => {
    setImageErrors(prev => ({ ...prev, [id]: true }))
  }

  // Calculation parameters
  const L = parseFloat(longueur) || 0
  const w = parseFloat(largeur) || 0
  const H = parseFloat(hauteur) || 0
  const nbPortes = parseInt(portes) || 0
  const nbFenetres = parseInt(fenetres) || 0

  // 1. Wall area
  const surfaceMurs = 2 * (L + w) * H
  // 2. Ceiling area
  const surfacePlafond = inclurePlafond ? (L * w) : 0
  // 3. Openings (Standard door: 1.8 m² ; Standard window: 1.2 m²)
  const deductionPortes = nbPortes * 1.8
  const deductionFenetres = nbFenetres * 1.2
  const totalDeductions = deductionPortes + deductionFenetres

  // 4. Net paint area (Clamped to 0)
  const surfaceNette = Math.max(0, surfaceMurs + surfacePlafond - totalDeductions)
  
  // 5. Required paint volume based on coats
  const surfaceTotaleAvecCouches = surfaceNette * couches
  const quantiteNecessaire = surfaceTotaleAvecCouches / selectedProduct.rendement

  // 6. Optimal packaging distribution
  const bigSize = selectedProduct.sizes[0]
  const smallSize = selectedProduct.sizes[1]
  const smallestSize = selectedProduct.sizes[selectedProduct.sizes.length - 1]

  let remaining = quantiteNecessaire
  let bigPotsCount = 0
  let smallPotsCount = 0
  let smallestPotsCount = 0

  if (remaining > 0) {
    if (selectedProduct.sizes.length === 3) { // 3 sizes: [20, 5, 1]
      const size1 = selectedProduct.sizes[0]
      const size2 = selectedProduct.sizes[1]
      const size3 = selectedProduct.sizes[2]

      bigPotsCount = Math.floor(remaining / size1)
      remaining %= size1

      smallPotsCount = Math.floor(remaining / size2)
      remaining %= size2

      smallestPotsCount = Math.ceil(remaining / size3)

      // Optimize
      if (smallestPotsCount * size3 >= size2) {
        smallPotsCount += 1
        smallestPotsCount = 0
      }
      if (smallPotsCount * size2 >= size1) {
        bigPotsCount += 1
        smallPotsCount = 0
      }
    } else { // 2 sizes: [30, 5]
      const size1 = selectedProduct.sizes[0]
      const size2 = selectedProduct.sizes[1]

      bigPotsCount = Math.floor(remaining / size1)
      remaining %= size1

      smallPotsCount = Math.ceil(remaining / size2)

      // Optimize
      if (smallPotsCount * size2 >= size1) {
        bigPotsCount += 1
        smallPotsCount = 0
      }
    }
  }

  // Format output text for the user
  const renderRecommendationText = () => {
    if (surfaceNette === 0) {
      return "Aucun pot requis (surface nette nulle)."
    }

    const unit = selectedProduct.unit
    const parts: string[] = []

    if (bigPotsCount > 0) {
      parts.push(`${bigPotsCount} pot${bigPotsCount > 1 ? 's' : ''} de ${bigSize} ${unit}`)
    }
    if (smallPotsCount > 0) {
      parts.push(`${smallPotsCount} pot${smallPotsCount > 1 ? 's' : ''} de ${smallSize} ${unit}`)
    }
    if (smallestPotsCount > 0) {
      parts.push(`${smallestPotsCount} pot${smallestPotsCount > 1 ? 's' : ''} de ${smallestSize} ${unit}`)
    }

    return parts.length > 0 ? parts.join(' et ') : `1 pot de ${smallestSize} ${unit}`
  }

  const triggerCalculate = () => {
    setIsCalculating(true)
    setTimeout(() => {
      setIsCalculating(false)
      setShowResults(true)
    }, 500)
  }

  const resetFields = () => {
    setLongueur('4')
    setLargeur('3')
    setHauteur('2.8')
    setPortes('1')
    setFenetres('1')
    setInclurePlafond(false)
    setCouches(2)
  }

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 300
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. SOFT COLOR HERO BANNER (COLOR BLOCK BACKGROUND) ────────────────── */}
      <section className="relative pt-28 pb-14 bg-[#e8eff5] border-b border-brand-light-gray/60 overflow-hidden">
        <div className="absolute top-0 bottom-0 left-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 right-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
            ASSISTANCE TECHNIQUE CHANTIER // CALCULATEUR
          </span>
          <h1 className="font-display text-5xl sm:text-6xl tracking-wide uppercase leading-none text-brand-ink mb-4">
            CALCULATEUR DE <br />
            <span className="text-brand-blue font-normal text-outline">BESOINS MATIÈRES</span>
          </h1>
          <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed max-w-xl border-l-2 border-brand-cyan pl-6">
            Déterminez précisément la quantité de peinture nécessaire pour vos pièces afin de commander le nombre exact de pots et d'éviter le gaspillage.
          </p>
        </div>
      </section>

      {/* ── 2. CAROUSEL SELECTION DE LA BASE DE PEINTURE ────────────────── */}
      <section className="py-12 bg-brand-concrete border-b border-brand-light-gray/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-1">
                ÉTAPE 1 // SÉLECTION DU MATÉRIAU
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-brand-ink uppercase tracking-wide">
                1- Choisir votre base
              </h2>
            </div>
            
            {/* Carousel navigation arrows */}
            <div className="flex gap-2">
              <button 
                onClick={() => scrollCarousel('left')}
                className="w-10 h-10 border border-brand-light-gray hover:border-brand-blue flex items-center justify-center text-brand-blue hover:bg-white transition-colors focus:outline-none"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scrollCarousel('right')}
                className="w-10 h-10 border border-brand-light-gray hover:border-brand-blue flex items-center justify-center text-brand-blue hover:bg-white transition-colors focus:outline-none"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Carousel container */}
          <div 
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-6 pt-2 scrollbar-none snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {productsList.map((product) => {
              const isSelected = selectedProduct.id === product.id
              const hasImageError = imageErrors[product.id]
              
              return (
                <div 
                  key={product.id}
                  className={`flex-none w-[280px] snap-start bg-white border transition-all duration-300 rounded-bl-[40px] p-6 flex flex-col justify-between relative group ${
                    isSelected 
                      ? 'border-brand-blue shadow-lg ring-1 ring-brand-blue' 
                      : 'border-brand-light-gray/80 hover:border-brand-blue/60 shadow-sm'
                  }`}
                >
                  {/* Corner indicator */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 text-brand-blue">
                      <Check className="w-5 h-5 stroke-[3]" />
                    </div>
                  )}

                  <div className="w-full">
                    {/* Category tag */}
                    <span className="font-condensed text-[9px] font-bold tracking-wider text-brand-steel uppercase block mb-1">
                      {product.category}
                    </span>

                    {/* Paint Image or Fallback SVG */}
                    <div className="my-3 min-h-[140px] flex items-center justify-center">
                      {!hasImageError ? (
                        <img 
                          src={product.imagePath} 
                          alt={product.name} 
                          onError={() => handleImageError(product.id)}
                          className="max-h-[130px] object-contain mx-auto transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <PaintBucketGraphic themeColor={product.colorTheme} name={product.name} />
                      )}
                    </div>

                    <h3 className="font-display text-base text-brand-ink uppercase tracking-wide mb-2 mt-4 text-center line-clamp-1">
                      {product.name}
                    </h3>
                    
                    <p className="font-sans text-[11px] text-brand-steel text-center line-clamp-2 min-h-[32px] px-2 mb-4">
                      {product.desc}
                    </p>
                  </div>

                  <div className="pt-2 w-full text-center">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className={`w-full py-2.5 rounded-full text-[10px] font-black tracking-widest uppercase transition-all duration-300 ${
                        isSelected 
                          ? 'bg-brand-blue text-white shadow-md' 
                          : 'bg-brand-concrete hover:bg-brand-blue hover:text-white text-brand-ink'
                      }`}
                    >
                      {isSelected ? 'Sélectionné' : 'Choisir'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 3. MAIN WIZARD FOR INPUTS & RESULTS ────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Room Measures Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-brand-light-gray p-8 relative shadow-sm">
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-brand-light-gray/20 pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6 border-b border-brand-light-gray pb-3">
                <Paintbrush className="w-5 h-5 text-brand-blue" />
                <h3 className="font-display text-lg text-brand-ink uppercase tracking-wide">
                  2- Mesures de la pièce
                </h3>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                    Longueur en mètre*
                  </label>
                  <input
                    type="number"
                    value={longueur}
                    onChange={(e) => setLongueur(e.target.value)}
                    min="0.1"
                    step="0.1"
                    placeholder="5.0"
                    className="w-full bg-brand-concrete/30 text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-blue outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                    Largeur en mètre*
                  </label>
                  <input
                    type="number"
                    value={largeur}
                    onChange={(e) => setLargeur(e.target.value)}
                    min="0.1"
                    step="0.1"
                    placeholder="4.0"
                    className="w-full bg-brand-concrete/30 text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-blue outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                    Hauteur en mètre*
                  </label>
                  <input
                    type="number"
                    value={hauteur}
                    onChange={(e) => setHauteur(e.target.value)}
                    min="0.1"
                    step="0.1"
                    placeholder="2.8"
                    className="w-full bg-brand-concrete/30 text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-blue outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                    Nombre de portes
                  </label>
                  <input
                    type="number"
                    value={portes}
                    onChange={(e) => setPortes(e.target.value)}
                    min="0"
                    placeholder="1"
                    className="w-full bg-brand-concrete/30 text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-blue outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                    Nombre de fenêtres
                  </label>
                  <input
                    type="number"
                    value={fenetres}
                    onChange={(e) => setFenetres(e.target.value)}
                    min="0"
                    placeholder="1"
                    className="w-full bg-brand-concrete/30 text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-blue outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Toggles & Options */}
              <div className="space-y-4 pt-4 border-t border-brand-light-gray mb-8">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={inclurePlafond}
                    onChange={(e) => setInclurePlafond(e.target.checked)}
                    className="w-4.5 h-4.5 rounded-none border-brand-light-gray text-brand-blue focus:ring-brand-blue accent-brand-blue"
                  />
                  <span className="font-sans text-xs text-brand-steel group-hover:text-brand-ink transition-colors font-bold uppercase tracking-wider">
                    Inclure le plafond dans le calcul
                  </span>
                </label>

                <div className="flex items-center gap-3">
                  <span className="font-sans text-xs text-brand-steel font-bold uppercase tracking-wider">
                    Nombre de couches préconisé :
                  </span>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((n) => (
                      <button
                        key={n}
                        onClick={() => setCouches(n)}
                        className={`w-8 h-8 font-display text-xs border transition-colors ${
                          couches === n
                            ? 'bg-brand-blue border-brand-blue text-white'
                            : 'bg-white border-brand-light-gray hover:border-brand-blue text-brand-steel'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={resetFields}
                  className="flex items-center gap-1.5 text-brand-steel hover:text-brand-ink font-condensed font-black tracking-widest text-[10px] uppercase transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Réinitialiser</span>
                </button>

                <button
                  onClick={triggerCalculate}
                  className="px-8 py-3.5 bg-brand-blue hover:bg-brand-cyan text-white font-condensed font-black tracking-widest text-xs uppercase shadow-lg hover:shadow-xl transition-all"
                >
                  Calculer
                </button>
              </div>
            </div>

            {/* Area Details Explanations Card */}
            <div className="bg-[#f8fafc] border border-brand-light-gray p-6">
              <div className="flex items-start gap-3">
                <Info className="w-4.5 h-4.5 text-brand-cyan mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-display text-xs uppercase text-brand-ink tracking-wider mb-2 font-bold">Méthode de calcul industrielle</h4>
                  <ul className="space-y-1.5 font-sans text-[11px] text-brand-steel leading-relaxed">
                    <li>• <strong>Périmètre de la pièce :</strong> 2 × (Longueur + Largeur) = {2 * (L + w)} m</li>
                    <li>• <strong>Surface brute des murs :</strong> Périmètre × Hauteur = {surfaceMurs.toFixed(2)} m²</li>
                    {inclurePlafond && <li>• <strong>Surface du plafond (incluse) :</strong> Longueur × Largeur = {surfacePlafond.toFixed(2)} m²</li>}
                    <li>• <strong>Déduction portes :</strong> {nbPortes} porte(s) × 1.80 m² = -{deductionPortes.toFixed(2)} m²</li>
                    <li>• <strong>Déduction fenêtres :</strong> {nbFenetres} fenêtre(s) × 1.20 m² = -{deductionFenetres.toFixed(2)} m²</li>
                    <li className="pt-1.5 border-t border-slate-200 mt-1.5 font-bold text-brand-ink">
                      • Surface nette totale = {surfaceNette.toFixed(2)} m²
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Results Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              
              <div className="bg-brand-dark-navy border border-white/5 p-8 text-white relative shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-white/10 pointer-events-none" />
                <div className="absolute inset-0 bg-dot-grid opacity-[0.02] pointer-events-none" />

                <div className="flex items-center gap-2.5 mb-8 border-b border-white/10 pb-4">
                  <Calculator className="w-5 h-5 text-brand-cyan" />
                  <h3 className="font-display text-lg tracking-wider uppercase">Fiche de Résultat</h3>
                </div>

                <AnimatePresence mode="wait">
                  {isCalculating ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-16 flex flex-col items-center justify-center space-y-4"
                    >
                      <div className="w-10 h-10 border-4 border-brand-cyan/20 border-t-brand-cyan rounded-full animate-spin" />
                      <span className="font-condensed text-[10px] tracking-widest uppercase text-brand-steel">Calcul de la surface et répartition...</span>
                    </motion.div>
                  ) : showResults ? (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-8"
                    >
                      {/* Negative surface warnings */}
                      {surfaceMurs + surfacePlafond < totalDeductions && (
                        <div className="bg-amber-500/10 border-l-2 border-amber-500 p-4 text-xs text-amber-300 font-sans flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                          <span>
                            <strong>Attention :</strong> La surface des portes et fenêtres ({totalDeductions.toFixed(1)} m²) dépasse la surface brute des murs et plafond ({ (surfaceMurs + surfacePlafond).toFixed(1) } m²). La surface nette a été ramenée à 0.
                          </span>
                        </div>
                      )}

                      {/* Surface box */}
                      <div className="bg-white/5 border-l-2 border-brand-cyan p-5">
                        <p className="font-condensed text-[10px] text-brand-steel uppercase tracking-widest mb-1.5">Surface</p>
                        <p className="font-sans text-xs text-brand-concrete/70 mb-2">
                          Surface approximative de votre pièce
                        </p>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-5xl text-brand-cyan">
                            {surfaceNette.toFixed(2)}
                          </span>
                          <span className="font-condensed text-xl font-bold text-brand-concrete">mètre²</span>
                        </div>
                      </div>

                      {/* Recommendation block */}
                      <div className="border-t border-white/10 pt-6">
                        <span className="font-condensed text-[10px] text-brand-steel uppercase tracking-widest font-black block mb-4">
                          SIPPEC VOUS RECOMMANDE :
                        </span>
                        
                        <div className="bg-white/5 border border-white/10 p-5 flex items-start gap-4">
                          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0 border border-white/5 text-brand-cyan">
                            <Paintbrush className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-display text-xl text-white leading-snug mb-1">
                              {renderRecommendationText()}
                            </p>
                            <p className="font-sans text-[11px] text-brand-concrete/65">
                              de <strong>{selectedProduct.name}</strong> ({selectedProduct.category})
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Volume requirement details */}
                      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 text-xs font-sans">
                        <div className="bg-white/[0.02] border border-white/5 p-4">
                          <span className="text-brand-steel block text-[9px] uppercase tracking-wider mb-1">Total Nécessaire</span>
                          <span className="text-white font-bold text-base">
                            {quantiteNecessaire.toFixed(1)} {selectedProduct.unit}
                          </span>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 p-4">
                          <span className="text-brand-steel block text-[9px] uppercase tracking-wider mb-1">Nombre de couches</span>
                          <span className="text-white font-bold text-base">{couches}</span>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Technical disclaimer */}
              <div className="bg-white border border-brand-light-gray p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <Info className="w-4 h-4 text-brand-cyan mt-0.5 shrink-0" />
                  <p className="font-sans text-[11px] text-brand-steel leading-relaxed">
                    Les calculs sont basés sur le rendement théorique du produit en conditions normales. Nous vous recommandons de majorer la quantité de 10% pour compenser les pertes d'application et la porosité des supports.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

    </main>
  )
}
