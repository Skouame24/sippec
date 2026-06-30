'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Paintbrush, RotateCcw, Info, ArrowRight, Home, Layout, HelpCircle } from 'lucide-react'
import Magnetic from '@/components/Magnetic'
import AuroraBackground from '@/components/AuroraBackground'

// Define the available paint collections
const paintCollections = [
  {
    name: 'Collection Royal© (Finition Premium)',
    colors: [
      { name: 'Blanc Pur Royal', hex: '#FFFFFF', ref: 'RY.001 // BLANC', desc: 'Lumière maximale, mat soyeux' },
      { name: 'Ivoire Doux', hex: '#FDF6E2', ref: 'RY.012 // IVOIRE', desc: 'Chaleur subtile et accueillante' },
      { name: 'Bleu Horizon', hex: '#D2E5F2', ref: 'RY.240 // BLEU', desc: 'Apaisant, idéal pour pièces de vie' },
      { name: 'Vert d\'Eau', hex: '#D5EAD8', ref: 'RY.192 // VERT', desc: 'Fraîcheur naturelle et sérénité' },
      { name: 'Sable du Sahara', hex: '#EAE0C8', ref: 'RY.088 // SABLE', desc: 'Élégance minérale intemporelle' }
    ]
  },
  {
    name: 'Collection Maestria© (Haute Technicité)',
    colors: [
      { name: 'Corail Intense', hex: '#E8521A', ref: 'MA.045 // CORAIL', desc: 'Vibrance chaleureuse et moderne' },
      { name: 'Bleu Outremer', hex: '#005081', ref: 'MA.104 // BLEU', desc: 'Profondeur élégante et structurée' },
      { name: 'Jaune Tournesol', hex: '#F9D030', ref: 'MA.032 // JAUNE', desc: 'Énergie solaire stimulante' },
      { name: 'Gris Acier', hex: '#7E8B96', ref: 'MA.704 // GRIS', desc: 'Design industriel épuré' },
      { name: 'Rouge Signal', hex: '#C8102E', ref: 'MA.301 // ROUGE', desc: 'Accentuation graphique dynamique' }
    ]
  },
  {
    name: 'Collection Champion© (Rapport Qualité/Prix)',
    colors: [
      { name: 'Crème Champion', hex: '#F8F1DE', ref: 'CH.010 // CREME', desc: 'Satiné lumineux et couvrant' },
      { name: 'Ocre Tradition', hex: '#D7A15C', ref: 'CH.092 // OCRE', desc: 'Teinte terreuse authentique' },
      { name: 'Chocolat Chaud', hex: '#5A463B', ref: 'CH.502 // CHOCOLAT', desc: 'Cosy, parfait pour soubassements' },
      { name: 'Gris Béton', hex: '#A8B1B8', ref: 'CH.701 // GRIS', desc: 'Neutralité moderne passe-partout' }
    ]
  }
]

export default function SimulateurPage() {
  const [activeRoom, setActiveRoom] = useState<'salon' | 'chambre' | 'facade'>('salon')
  const [selectedWall, setSelectedWall] = useState<'wallMain' | 'wallAccent'>('wallMain')
  
  // State for colored walls
  const [colors, setColors] = useState({
    wallMain: { name: 'Blanc Pur Royal', hex: '#FFFFFF', ref: 'RY.001 // BLANC' },
    wallAccent: { name: 'Bleu Outremer', hex: '#005081', ref: 'MA.104 // BLEU' }
  })

  const handleColorSelect = (color: typeof paintCollections[0]['colors'][0]) => {
    setColors(prev => ({
      ...prev,
      [selectedWall]: color
    }))
  }

  const resetColors = () => {
    setColors({
      wallMain: { name: 'Blanc Pur Royal', hex: '#FFFFFF', ref: 'RY.001 // BLANC' },
      wallAccent: { name: 'Bleu Outremer', hex: '#005081', ref: 'MA.104 // BLEU' }
    })
  }

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. HERO HEADER ────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-16 bg-[#e8eff5] border-b border-brand-light-gray/60 overflow-hidden">
        <AuroraBackground />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
            STUDIO DE CONCEPTION NUMÉRIQUE
          </span>
          
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-brand-ink uppercase tracking-tight mb-4">
            SIMULATEUR DE <span className="text-brand-orange">TEINTES</span>
          </h1>
          
          <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed max-w-2xl border-l-[3px] border-brand-cyan pl-6">
            Visualisez instantanément le rendu des peintures SIPPEC Royal, Maestria et Champion sur nos plans d'architecte interactifs. Associez le blanc de base à des accents colorés pour concevoir l'ambiance idéale de vos projets.
          </p>
        </div>
      </section>

      {/* ── 2. DASHBOARD AREA ─────────────────────────────────────────────── */}
      <section className="py-20 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column — Interactive SVG Room Visualizer */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Room Selector Tabs */}
              <div className="flex border border-brand-light-gray bg-brand-concrete p-1.5 shadow-sm justify-between">
                {[
                  { id: 'salon', label: 'Salon Contemporain', icon: <Layout className="w-4 h-4" /> },
                  { id: 'chambre', label: 'Chambre Parentale', icon: <Home className="w-4 h-4" /> },
                  { id: 'facade', label: 'Façade Extérieure', icon: <Paintbrush className="w-4 h-4" /> }
                ].map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setActiveRoom(room.id as any)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 text-xs font-condensed font-black uppercase tracking-widest transition-all duration-300 ${
                      activeRoom === room.id
                        ? 'bg-brand-blue text-white shadow-sm'
                        : 'text-brand-steel hover:text-brand-ink hover:bg-white/50'
                    }`}
                  >
                    {room.icon}
                    <span>{room.label}</span>
                  </button>
                ))}
              </div>

              {/* SVG Canvas Container */}
              <div className="relative border border-brand-light-gray bg-[#fbfbfb] p-8 aspect-video flex items-center justify-center overflow-hidden group shadow-inner">
                {/* Fine blueprint lines overlay */}
                <div className="absolute top-2 left-2 font-mono text-[8px] text-brand-steel/30">
                  CAMERA: PERSPECTIVE_ACTIVE // SCALE: 1:50
                </div>
                <div className="absolute bottom-2 right-2 font-mono text-[8px] text-brand-steel/30">
                  SIPPEC DIGITAL SIMULATOR V1.2
                </div>

                {/* Dynamic Room SVGs */}
                <AnimatePresence mode="wait">
                  {activeRoom === 'salon' && (
                    <motion.svg
                      key="salon"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4 }}
                      viewBox="0 0 800 450"
                      className="w-full h-full text-brand-ink stroke-[1.5] stroke-brand-ink/80 fill-none"
                    >
                      {/* Ceiling */}
                      <polygon points="100,50 700,50 600,100 200,100" className="fill-[#f5f5f5]" />
                      <line x1="200" y1="100" x2="600" y2="100" />
                      
                      {/* Floor */}
                      <polygon points="200,350 600,350 700,400 100,400" className="fill-[#e5e5e5]" />
                      
                      {/* Left Wall (Accent Wall) */}
                      <polygon
                        points="100,50 200,100 200,350 100,400"
                        className="transition-colors duration-500 cursor-pointer"
                        style={{ fill: colors.wallAccent.hex }}
                        onClick={() => setSelectedWall('wallAccent')}
                      />
                      
                      {/* Back Wall (Main Wall) */}
                      <polygon
                        points="200,100 600,100 600,350 200,350"
                        className="transition-colors duration-500 cursor-pointer"
                        style={{ fill: colors.wallMain.hex }}
                        onClick={() => setSelectedWall('wallMain')}
                      />

                      {/* Right Wall */}
                      <polygon points="600,100 700,50 700,400 600,350" className="fill-[#ebebeb]" />

                      {/* Window details on right wall */}
                      <polygon points="620,120 680,90 680,310 620,290" className="fill-[#dbeafe]/40" />
                      <line x1="650" y1="105" x2="650" y2="300" />
                      
                      {/* Sofa Outline in foreground */}
                      <rect x="300" y="240" width="200" height="80" rx="8" className="fill-white shadow-md stroke-brand-ink" />
                      <rect x="320" y="260" width="160" height="50" rx="4" className="fill-[#f8f9fa] stroke-brand-ink" />
                      <rect x="280" y="260" width="20" height="50" rx="4" className="fill-[#f8f9fa] stroke-brand-ink" />
                      <rect x="500" y="260" width="20" height="50" rx="4" className="fill-[#f8f9fa] stroke-brand-ink" />
                      
                      {/* Decorative Plant */}
                      <circle cx="240" cy="320" r="15" className="fill-white stroke-brand-ink" />
                      <path d="M240,305 Q225,270 230,250 M240,305 Q255,270 250,250 M240,305 Q240,260 238,240" className="stroke-brand-cyan" />
                      
                      {/* Interactive indicator overlays */}
                      <circle cx="150" cy="225" r="8" className={`fill-white stroke-[2] ${selectedWall === 'wallAccent' ? 'stroke-brand-orange animate-ping' : 'stroke-brand-blue'}`} />
                      <circle cx="150" cy="225" r="4" className={selectedWall === 'wallAccent' ? 'fill-brand-orange' : 'fill-brand-blue'} />
                      
                      <circle cx="400" cy="200" r="8" className={`fill-white stroke-[2] ${selectedWall === 'wallMain' ? 'stroke-brand-orange animate-ping' : 'stroke-brand-blue'}`} />
                      <circle cx="400" cy="200" r="4" className={selectedWall === 'wallMain' ? 'fill-brand-orange' : 'fill-brand-blue'} />
                    </motion.svg>
                  )}

                  {activeRoom === 'chambre' && (
                    <motion.svg
                      key="chambre"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4 }}
                      viewBox="0 0 800 450"
                      className="w-full h-full text-brand-ink stroke-[1.5] stroke-brand-ink/80 fill-none"
                    >
                      {/* Main Back Wall */}
                      <polygon
                        points="150,80 650,80 650,330 150,330"
                        className="transition-colors duration-500 cursor-pointer"
                        style={{ fill: colors.wallMain.hex }}
                        onClick={() => setSelectedWall('wallMain')}
                      />
                      
                      {/* Accent Headboard Wall section */}
                      <rect
                        x="200"
                        y="160"
                        width="400"
                        height="170"
                        className="transition-colors duration-500 cursor-pointer"
                        style={{ fill: colors.wallAccent.hex }}
                        onClick={() => setSelectedWall('wallAccent')}
                      />

                      {/* Ceiling & Floor lines */}
                      <line x1="50" y1="30" x2="150" y2="80" />
                      <line x1="750" y1="30" x2="650" y2="80" />
                      <line x1="150" y1="330" x2="50" y2="400" />
                      <line x1="650" y1="330" x2="750" y2="400" />

                      {/* Bed Outline */}
                      <rect x="250" y="220" width="300" height="110" className="fill-white stroke-brand-ink" />
                      <rect x="250" y="200" width="300" height="20" rx="4" className="fill-white stroke-brand-ink" />
                      {/* Pillows */}
                      <rect x="280" y="205" width="100" height="25" rx="3" className="fill-brand-concrete stroke-brand-ink" />
                      <rect x="420" y="205" width="100" height="25" rx="3" className="fill-brand-concrete stroke-brand-ink" />

                      {/* Bedside tables */}
                      <rect x="170" y="250" width="60" height="80" className="fill-white stroke-brand-ink" />
                      <rect x="570" y="250" width="60" height="80" className="fill-white stroke-brand-ink" />
                      
                      {/* Lamps */}
                      <path d="M190,250 L210,250 L200,220 Z" className="fill-brand-concrete stroke-brand-ink" />
                      <path d="M590,250 L610,250 L600,220 Z" className="fill-brand-concrete stroke-brand-ink" />

                      {/* Indicators */}
                      <circle cx="400" cy="120" r="8" className={`fill-white stroke-[2] ${selectedWall === 'wallMain' ? 'stroke-brand-orange animate-ping' : 'stroke-brand-blue'}`} />
                      <circle cx="400" cy="120" r="4" className={selectedWall === 'wallMain' ? 'fill-brand-orange' : 'fill-brand-blue'} />

                      <circle cx="400" cy="245" r="8" className={`fill-white stroke-[2] ${selectedWall === 'wallAccent' ? 'stroke-brand-orange animate-ping' : 'stroke-brand-blue'}`} />
                      <circle cx="400" cy="245" r="4" className={selectedWall === 'wallAccent' ? 'fill-brand-orange' : 'fill-brand-blue'} />
                    </motion.svg>
                  )}

                  {activeRoom === 'facade' && (
                    <motion.svg
                      key="facade"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4 }}
                      viewBox="0 0 800 450"
                      className="w-full h-full text-brand-ink stroke-[1.5] stroke-brand-ink/80 fill-none"
                    >
                      {/* Roof Background */}
                      <polygon points="100,160 400,60 700,160" className="fill-brand-ink/5" />

                      {/* Main Facade Wall */}
                      <polygon
                        points="120,160 680,160 680,380 120,380"
                        className="transition-colors duration-500 cursor-pointer"
                        style={{ fill: colors.wallMain.hex }}
                        onClick={() => setSelectedWall('wallMain')}
                      />

                      {/* Garage Door or Accent Section */}
                      <rect
                        x="180"
                        y="220"
                        width="180"
                        height="160"
                        className="transition-colors duration-500 cursor-pointer"
                        style={{ fill: colors.wallAccent.hex }}
                        onClick={() => setSelectedWall('wallAccent')}
                      />

                      {/* Accent Front door */}
                      <rect x="420" y="240" width="80" height="140" className="fill-white stroke-brand-ink" />
                      <circle cx="440" cy="310" r="3" className="fill-brand-ink" />

                      {/* Windows */}
                      <rect x="540" y="200" width="100" height="80" className="fill-[#dbeafe]/40 stroke-brand-ink" />
                      <line x1="590" y1="200" x2="590" y2="280" />
                      <line x1="540" y1="240" x2="640" y2="240" />

                      {/* Roof structure lines */}
                      <line x1="100" y1="160" x2="400" y2="60" className="stroke-[3]" />
                      <line x1="400" y1="60" x2="700" y2="160" className="stroke-[3]" />

                      {/* Indicators */}
                      <circle cx="500" cy="180" r="8" className={`fill-white stroke-[2] ${selectedWall === 'wallMain' ? 'stroke-brand-orange animate-ping' : 'stroke-brand-blue'}`} />
                      <circle cx="500" cy="180" r="4" className={selectedWall === 'wallMain' ? 'fill-brand-orange' : 'fill-brand-blue'} />

                      <circle cx="270" cy="290" r="8" className={`fill-white stroke-[2] ${selectedWall === 'wallAccent' ? 'stroke-brand-orange animate-ping' : 'stroke-brand-blue'}`} />
                      <circle cx="270" cy="290" r="4" className={selectedWall === 'wallAccent' ? 'fill-brand-orange' : 'fill-brand-blue'} />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </div>

              {/* Selector Label Details */}
              <div className="grid grid-cols-2 gap-4 border border-brand-light-gray p-6 bg-brand-concrete/40">
                <div>
                  <span className="font-condensed text-[9px] font-bold text-brand-cyan tracking-widest block uppercase mb-1">
                    CIBLE SELECTIONNÉE
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${selectedWall === 'wallMain' ? 'bg-brand-blue' : 'bg-brand-orange'}`} />
                    <span className="font-display text-lg uppercase text-brand-ink">
                      {selectedWall === 'wallMain' ? 'Mur Principal' : 'Mur d\'Accent'}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-condensed text-[9px] font-bold text-brand-steel tracking-widest block uppercase mb-1">
                    TEINTE ACTIVE
                  </span>
                  <span className="font-mono text-xs font-black text-brand-ink">
                    {selectedWall === 'wallMain' ? colors.wallMain.name : colors.wallAccent.name}
                  </span>
                  <span className="block font-mono text-[9px] text-brand-steel/60">
                    {selectedWall === 'wallMain' ? colors.wallMain.ref : colors.wallAccent.ref}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column — Interactive Color Palette Drawer */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-brand-concrete border border-brand-light-gray p-6 sm:p-8">
                <div className="flex justify-between items-center mb-6 border-b border-brand-light-gray/60 pb-3">
                  <h3 className="font-display text-lg text-brand-ink uppercase tracking-wide flex items-center gap-2">
                    <Paintbrush className="w-4 h-4 text-brand-orange" />
                    <span>Nuanciers SIPPEC</span>
                  </h3>
                  <button
                    onClick={resetColors}
                    className="flex items-center gap-1.5 font-condensed font-black tracking-widest text-[9px] uppercase text-brand-steel hover:text-brand-orange transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Réinitialiser</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {paintCollections.map((collection, cIdx) => (
                    <div key={cIdx} className="space-y-3">
                      <span className="font-condensed text-[10px] font-black tracking-wider text-brand-steel block uppercase border-b border-brand-light-gray/30 pb-1">
                        {collection.name}
                      </span>
                      
                      <div className="grid grid-cols-5 gap-2.5">
                        {collection.colors.map((color, colorIdx) => {
                          const isSelected = selectedWall === 'wallMain' 
                            ? colors.wallMain.hex === color.hex
                            : colors.wallAccent.hex === color.hex

                          return (
                            <button
                              key={colorIdx}
                              onClick={() => handleColorSelect(color)}
                              className={`aspect-square border p-0.5 transition-all duration-300 relative group/color flex items-center justify-center ${
                                isSelected 
                                  ? 'border-brand-ink scale-105 shadow-md' 
                                  : 'border-brand-light-gray/60 hover:border-brand-steel hover:scale-102'
                              }`}
                              style={{ backgroundColor: color.hex }}
                              title={color.name}
                            >
                              {/* Inner focus frame for selection */}
                              {isSelected && (
                                <span className={`absolute inset-0.5 border ${
                                  color.hex === '#FFFFFF' || color.hex === '#FDF6E2' ? 'border-brand-ink/40' : 'border-white/50'
                                }`} />
                              )}
                              
                              {/* Hover details bubble */}
                              <span className="absolute bottom-full mb-2 bg-brand-ink text-white text-[9px] font-sans px-2.5 py-1 whitespace-nowrap rounded pointer-events-none opacity-0 group-hover/color:opacity-100 transition-opacity z-50 shadow-md">
                                {color.name}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Quantity & Estimation Widget */}
              <div className="border border-brand-light-gray p-6 sm:p-8 bg-[#fbfbfb]">
                <h4 className="font-display text-md text-brand-ink uppercase tracking-wide mb-4 border-b border-brand-light-gray/40 pb-2">
                  Estimation de la commande
                </h4>
                
                <div className="space-y-4 font-sans text-xs">
                  <div className="flex justify-between border-b border-brand-concrete pb-2.5">
                    <span className="text-brand-steel">Surface estimée (murs simulés) :</span>
                    <span className="font-mono font-bold text-brand-ink">
                      {activeRoom === 'salon' ? '45 m²' : activeRoom === 'chambre' ? '32 m²' : '78 m²'}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-brand-concrete pb-2.5">
                    <span className="text-brand-steel">Peinture principale :</span>
                    <span className="font-mono font-bold text-brand-ink text-right">
                      {colors.wallMain.name} <br/>
                      <span className="text-[10px] text-brand-steel/50 block font-normal">{colors.wallMain.ref}</span>
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-brand-concrete pb-2.5">
                    <span className="text-brand-steel">Peinture d'accent :</span>
                    <span className="font-mono font-bold text-brand-ink text-right">
                      {colors.wallAccent.name} <br/>
                      <span className="text-[10px] text-brand-steel/50 block font-normal">{colors.wallAccent.ref}</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline border-b border-brand-concrete pb-2.5">
                    <span className="text-brand-steel">Litrages recommandés (2 couches) :</span>
                    <span className="font-mono font-bold text-brand-orange text-lg">
                      {activeRoom === 'salon' ? '12 Litres' : activeRoom === 'chambre' ? '8 Litres' : '22 Litres'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 bg-brand-concrete/30 p-4 border border-brand-light-gray/60">
                  <Info className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                  <p className="font-sans text-[11px] text-brand-steel leading-relaxed">
                    Cette estimation est basée sur un rendement moyen de 9 m²/L en deux couches. Les besoins réels peuvent varier selon la porosité du support.
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Magnetic strength={0.25}>
                    <Link
                      href="/contact?service=technique&message=Demande%20de%20devis%20peinture%20simulator#contact-form"
                      className="btn-glow flex items-center justify-between w-full bg-brand-blue text-white font-condensed font-black tracking-widest text-[10px] uppercase px-5 py-3.5 hover:bg-brand-cyan transition-colors"
                    >
                      <span>Demander un devis avec ces teintes</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Magnetic>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ── 3. EXPLAINER FOOTER ───────────────────────────────────────────── */}
      <section className="py-20 bg-brand-concrete border-t border-brand-light-gray relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <HelpCircle className="w-8 h-8 text-brand-cyan mx-auto mb-4" />
          <h3 className="font-display text-2xl uppercase tracking-wide text-brand-ink mb-4">
            Comment fonctionne le simulateur ?
          </h3>
          <p className="font-sans text-brand-steel text-sm leading-relaxed max-w-2xl mx-auto">
            1. Sélectionnez un type de pièce ou de surface dans les onglets supérieurs. <br/>
            2. Cliquez sur l'indicateur d'un mur (Mur Principal ou Mur d'Accent) sur le plan interactif. <br/>
            3. Choisissez une teinte dans nos collections pour l'appliquer. L'estimation du volume nécessaire se mettra à jour instantanément.
          </p>
        </div>
      </section>

    </main>
  )
}
