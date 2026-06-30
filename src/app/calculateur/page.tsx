'use client'

import { useState } from 'react'
import { Calculator, RotateCcw, Info } from 'lucide-react'

const typesPeinture = [
  { id: 'vinylique', label: 'Peinture Vinylique', rendement: 9 },
  { id: 'glycero', label: 'Peinture Glycérophtalique', rendement: 11 },
  { id: 'enduit', label: 'Enduit de Surface', rendement: 1.2 },
  { id: 'antirouille', label: 'Peinture Antirouille', rendement: 9 },
  { id: 'facade', label: 'Peinture Façade', rendement: 8 },
]

const conditionnements = [
  { label: '1L', val: 1 },
  { label: '4L', val: 4 },
  { label: '10L', val: 10 },
  { label: '20L', val: 20 },
]

export default function CalculateurPage() {
  const [surface, setSurface] = useState('')
  const [longueur, setLongueur] = useState('')
  const [hauteur, setHauteur] = useState('')
  const [typePeinture, setTypePeinture] = useState('vinylique')
  const [couches, setCouches] = useState(2)
  const [mode, setMode] = useState<'surface' | 'dimensions'>('dimensions')

  const selectedType = typesPeinture.find(t => t.id === typePeinture)!
  const surf = mode === 'surface'
    ? parseFloat(surface) || 0
    : (parseFloat(longueur) || 0) * (parseFloat(hauteur) || 0)

  const totalSurface = surf * couches
  const litresNeeded = selectedType.id === 'enduit'
    ? totalSurface * selectedType.rendement
    : totalSurface / selectedType.rendement

  const isEnduit = selectedType.id === 'enduit'

  const bestConditionnements = conditionnements.map((cond) => ({
    ...cond,
    count: Math.ceil(litresNeeded / cond.val),
    total: Math.ceil(litresNeeded / cond.val) * cond.val,
    gaspillage: (Math.ceil(litresNeeded / cond.val) * cond.val) - litresNeeded,
  })).sort((a, b) => a.gaspillage - b.gaspillage)

  const reset = () => {
    setSurface('')
    setLongueur('')
    setHauteur('')
    setTypePeinture('vinylique')
    setCouches(2)
  }

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. SOFT COLOR HERO BANNER (COLOR BLOCK BACKGROUND) ────────────────── */}
      <section className="relative pt-28 pb-14 bg-[#e8eff5] border-b border-brand-light-gray/60 overflow-hidden">
        {/* Structural grid lines */}
        <div className="absolute top-0 bottom-0 left-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 right-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
            ASSISTANCE TECHNIQUE CHANTIER
          </span>
          <h1 className="font-display text-5xl sm:text-6xl tracking-wide uppercase leading-none text-brand-ink mb-4">
            CALCULATEUR DE <br />
            <span className="text-brand-blue">BESOINS MATIÈRES</span>
          </h1>
          <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed max-w-xl border-l-2 border-brand-cyan pl-6">
            Déterminez précisément le volume de peinture ou les kilogrammes d'enduits requis pour vos travaux afin de limiter le gaspillage sur vos chantiers.
          </p>
        </div>
      </section>

      {/* ── 2. CALCULATOR INTERFACE (BLUEPRINT THEME, SQUARE ELEMENTS) ───────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          
          {/* Left Column - Input Form */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* 1. Type de peinture */}
            <div className="bg-white border border-brand-light-gray p-8 relative">
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-light-gray/40" />
              <h3 className="font-display text-lg text-brand-ink uppercase tracking-wide mb-6 border-b border-brand-light-gray/60 pb-3">
                1. Sélectionner le Matériau
              </h3>
              
              <div className="space-y-3">
                {typesPeinture.map((t) => (
                  <label 
                    key={t.id}
                    className={`flex items-center gap-3 p-4 border cursor-pointer transition-all rounded-none ${
                      typePeinture === t.id
                        ? 'border-brand-cyan bg-brand-concrete/30'
                        : 'border-brand-light-gray hover:border-brand-cyan'
                    }`}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={t.id}
                      checked={typePeinture === t.id}
                      onChange={() => setTypePeinture(t.id)}
                      className="accent-brand-cyan"
                    />
                    <div className="font-sans text-xs">
                      <span className="font-bold text-brand-ink uppercase tracking-wider">{t.label}</span>
                      <span className="text-brand-steel ml-2">
                        ({t.id === 'enduit' ? `${t.rendement} kg/m²` : `${t.rendement} m²/L`})
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* 2. Surface */}
            <div className="bg-white border border-brand-light-gray p-8 relative">
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-light-gray/40" />
              <h3 className="font-display text-lg text-brand-ink uppercase tracking-wide mb-6 border-b border-brand-light-gray/60 pb-3">
                2. Déterminer la Surface
              </h3>

              {/* Mode switcher tabs */}
              <div className="flex bg-brand-concrete p-1 mb-6 border border-brand-light-gray">
                <button
                  onClick={() => setMode('dimensions')}
                  className={`flex-1 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider transition-all ${
                    mode === 'dimensions'
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'text-brand-steel hover:text-brand-ink'
                  }`}
                >
                  Dimensions du mur (L × H)
                </button>
                <button
                  onClick={() => setMode('surface')}
                  className={`flex-1 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider transition-all ${
                    mode === 'surface'
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'text-brand-steel hover:text-brand-ink'
                  }`}
                >
                  Surface brute (m²)
                </button>
              </div>

              {mode === 'dimensions' ? (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                      Longueur (mètres)
                    </label>
                    <input
                      type="number"
                      value={longueur}
                      onChange={(e) => setLongueur(e.target.value)}
                      placeholder="ex: 5.5"
                      min="0"
                      className="w-full bg-white text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                  <div>
                    <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                      Hauteur (mètres)
                    </label>
                    <input
                      type="number"
                      value={hauteur}
                      onChange={(e) => setHauteur(e.target.value)}
                      placeholder="ex: 2.7"
                      min="0"
                      className="w-full bg-white text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-1.5">
                    Surface Totale (m²)
                  </label>
                  <input
                    type="number"
                    value={surface}
                    onChange={(e) => setSurface(e.target.value)}
                    placeholder="ex: 25"
                    min="0"
                    className="w-full bg-white text-brand-ink font-sans text-sm p-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                  />
                </div>
              )}

              {surf > 0 && (
                <div className="mt-4 bg-brand-blue/5 border-l-2 border-brand-cyan px-4 py-3 text-xs text-brand-blue font-sans">
                  Surface calculée : <strong className="font-bold">{surf.toFixed(2)} m²</strong>
                </div>
              )}
            </div>

            {/* 3. Couches */}
            <div className="bg-white border border-brand-light-gray p-8 relative">
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-light-gray/40" />
              <h3 className="font-display text-lg text-brand-ink uppercase tracking-wide mb-6 border-b border-brand-light-gray/60 pb-3">
                3. Nombre de Couches
              </h3>
              
              <div className="flex gap-3">
                {[1, 2, 3].map((n) => (
                  <button 
                    key={n}
                    onClick={() => setCouches(n)}
                    className={`flex-1 py-3.5 font-condensed font-black tracking-widest text-xs uppercase transition-all ${
                      couches === n
                        ? 'bg-brand-blue text-white shadow-sm'
                        : 'bg-brand-concrete text-brand-steel border border-brand-light-gray hover:bg-white hover:text-brand-ink'
                    }`}
                  >
                    {n} {n === 1 ? 'couche' : 'couches'}
                  </button>
                ))}
              </div>
              <p className="text-[10px] font-sans text-brand-steel mt-3">
                💡 Note technique : Nous préconisons généralement 2 couches croisées pour une tenue et opacité optimale.
              </p>
            </div>

            <button 
              onClick={reset}
              className="flex items-center gap-2 text-brand-steel hover:text-brand-ink font-condensed font-black tracking-widest text-[11px] uppercase transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 
              <span>Réinitialiser les calculs</span>
            </button>
          </div>

          {/* Right Column - Results Panel */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              
              <div className="bg-brand-dark-navy border border-white/5 p-8 text-white relative">
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10" />
                
                <div className="flex items-center gap-2.5 mb-6 border-b border-white/10 pb-3">
                  <Calculator className="w-4 h-4 text-brand-cyan" />
                  <h3 className="font-display text-lg tracking-wider uppercase">Fiche de Résultat</h3>
                </div>

                {surf > 0 ? (
                  <div className="space-y-6">
                    <div className="bg-white/5 border-l-2 border-brand-cyan p-4">
                      <p className="font-sans text-[10px] text-brand-steel uppercase tracking-widest mb-1">Volume estimé</p>
                      <p className="font-display text-4xl text-brand-cyan">
                        {isEnduit
                          ? `${litresNeeded.toFixed(1)} kg`
                          : `${litresNeeded.toFixed(1)} Litres`
                        }
                      </p>
                      <p className="font-sans text-[10px] text-brand-concrete/60 mt-1">
                        Pour {surf.toFixed(1)} m² de support en {couches} couche{couches > 1 ? 's' : ''}
                      </p>
                    </div>

                    <div>
                      <p className="font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-widest mb-3">
                        RÉSERVOIRS RECOMMANDÉS :
                      </p>
                      <div className="space-y-2">
                        {bestConditionnements.slice(0, 3).map((c, i) => (
                          <div 
                            key={c.label}
                            className={`flex items-center justify-between p-4 font-sans text-xs border ${
                              i === 0 
                                ? 'bg-brand-blue border-brand-blue text-white font-bold' 
                                : 'bg-white/5 border-white/10 text-brand-concrete/80'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span>{c.count} × {c.label}</span>
                              {i === 0 && (
                                <span className="text-[9px] font-condensed tracking-widest uppercase bg-brand-cyan text-brand-ink px-2 py-0.5 font-bold">
                                  Optimal
                                </span>
                              )}
                            </div>
                            <span className="opacity-80">={c.total}L</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-4 opacity-45">📐</div>
                    <p className="font-sans text-xs text-brand-concrete/60 leading-relaxed uppercase tracking-wider">
                      Entrez les dimensions de vos supports<br />pour générer l'estimation technique
                    </p>
                  </div>
                )}
              </div>

              {/* Disclaimer */}
              <div className="bg-white border border-brand-light-gray p-6">
                <div className="flex items-start gap-3">
                  <Info className="w-4 h-4 text-brand-cyan mt-0.5 shrink-0" />
                  <p className="font-sans text-xs text-brand-steel leading-relaxed">
                    Estimations industrielles fournies à titre indicatif. Les rendements réels dépendent de la porosité de vos enduits et du matériel d'application. Prévoyez systématiquement une marge de sécurité de 10%.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

    </main>
  )
}
