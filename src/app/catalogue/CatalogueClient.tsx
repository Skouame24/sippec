'use client'

import { useState, useMemo } from 'react'
import { Search, X, ArrowRight, Home, Globe, HelpCircle } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import produits from '@/data/produits.json'
import { motion, AnimatePresence } from 'framer-motion'

// 1:1 Exact Solutions mapping from the original Peinture and Plasturgie sites
const solutionsList = [
  // ── DIVISION PEINTURE - SOLUTIONS INTÉRIEURES ──
  { 
    id: 'peinture-traitement', 
    label: 'TRAITEMENT DE SURFACE', 
    scope: 'interieur', 
    division: 'peinture',
    desc: 'Préparation des supports, enduits de lissage et d\'impression avant mise en peinture.', 
    details: ['Les enduits', 'Les impressions'],
    targetSubCat: 'traitement-surface' 
  },
  { 
    id: 'peinture-topcoat', 
    label: 'REVÊTEMENT ET TOP COAT', 
    scope: 'interieur', 
    division: 'peinture',
    desc: 'Finitions intérieures vinyliques et glycérophtaliques à fort pouvoir couvrant.', 
    details: ['Les Peintures Vinyliques', 'Les Peintures Glycérophtaliques'],
    targetSubCat: 'revetement-interieur' 
  },
  { 
    id: 'peinture-boiseries', 
    label: 'BOISERIES', 
    scope: 'interieur', 
    division: 'peinture',
    desc: 'Vernis, teintes, traitements et colles spécifiques pour l\'embellissement et la protection du bois.', 
    details: ['Les Vernis concentrés', 'Les Teintes à Vernis', 'Traitement des bois', 'Colle à bois'],
    targetSubCat: 'revetement-interieur' 
  },
  { 
    id: 'peinture-chimie', 
    label: 'CHIMIE', 
    scope: 'interieur', 
    division: 'peinture',
    desc: 'Peintures spéciales à tableau, acides et colorants universels concentrés.', 
    details: ['Peinture à tableau', 'Les acides', 'Les colorants universels'],
    targetSubCat: 'chimie' 
  },

  // ── DIVISION PEINTURE - SOLUTIONS EXTÉRIEURES ──
  { 
    id: 'peinture-revetement-ext', 
    label: 'REVÊTEMENT EXTÉRIEUR', 
    scope: 'exterieur', 
    division: 'peinture',
    desc: 'Peintures extérieures et enduits structurés résistants aux pluies et aux UV.', 
    details: ['Graffiato', 'Enduits façades', 'Résistant UV'],
    targetSubCat: 'revetement-exterieur' 
  },
  { 
    id: 'peinture-anticorrosion', 
    label: 'ANTICORROSION', 
    scope: 'exterieur', 
    division: 'peinture',
    desc: 'Primaires antirouille P77 et laques de protection pour métaux et charpentes métalliques.', 
    details: ['Primaires P77', 'Laque métaux', 'Anti-rouille'],
    targetSubCat: 'anticorrosion' 
  },

  // ── DIVISION PLASTURGIE - SOLUTIONS INTÉRIEURES ──
  { 
    id: 'plasturgie-usees', 
    label: 'EAUX USÉES', 
    scope: 'interieur', 
    division: 'plasturgie',
    desc: 'Tubes PVC d\'évacuation gravitaire pour les eaux usées et ménagères.', 
    details: ['Évacuation'],
    targetSubCat: 'gestion-eau' 
  },
  { 
    id: 'plasturgie-potable', 
    label: 'EAU POTABLE', 
    scope: 'interieur', 
    division: 'plasturgie',
    desc: 'Canalisations PVC et PE sous pression pour l\'adduction et la distribution.', 
    details: ['Adduction / Distribution', 'Eau chaude / Eau froide'],
    targetSubCat: 'gestion-eau' 
  },
  { 
    id: 'plasturgie-electricite', 
    label: 'ÉLECTRICITÉ', 
    scope: 'interieur', 
    division: 'plasturgie',
    desc: 'Gaines et conduits isolants de protection pour câbles électriques sous chape.', 
    details: ['Conduit des câbles'],
    targetSubCat: 'gestion-eau' 
  },
  { 
    id: 'plasturgie-decorations', 
    label: 'DÉCORATION', 
    scope: 'interieur', 
    division: 'plasturgie',
    desc: 'Profilés de finition, de protection et cache-câbles décoratifs.', 
    details: ['Murs & Plafond', 'Protection et Cache-Câble'],
    targetSubCat: 'gestion-eau' 
  },

  // ── DIVISION PLASTURGIE - SOLUTIONS EXTÉRIEURES ──
  { 
    id: 'plasturgie-ext-telecom', 
    label: 'TÉLÉCOMMUNICATION', 
    scope: 'exterieur', 
    division: 'plasturgie',
    desc: 'Conduits et fourreaux de protection pour réseaux télécom extérieurs.', 
    details: ['Conduit des câbles'],
    targetSubCat: 'gestion-eau' 
  },
  { 
    id: 'plasturgie-ext-usees', 
    label: 'EAUX USÉES', 
    scope: 'exterieur', 
    division: 'plasturgie',
    desc: 'Assainissement, évacuation gravitaire et collecte des eaux pluviales.', 
    details: ['Roto FS', 'Eau pluviale', 'Évacuation', 'Assainissement'],
    targetSubCat: 'gestion-eau' 
  },
  { 
    id: 'plasturgie-ext-potable', 
    label: 'EAU POTABLE', 
    scope: 'exterieur', 
    division: 'plasturgie',
    desc: 'Adduction, forage et stockage en cuves de grande capacité.', 
    details: ['Cuve (ROTOCUVE, ROTOPRO)', 'Irrigation', 'Adduction / Distribution', 'Forage'],
    targetSubCat: 'stockage-eau' 
  },
  { 
    id: 'plasturgie-ext-amenagement', 
    label: 'AMÉNAGEMENT EXTÉRIEUR', 
    scope: 'exterieur', 
    division: 'plasturgie',
    desc: 'Réseaux d\'arrosage et aménagement des espaces extérieurs.', 
    details: ['Arrosage'],
    targetSubCat: 'gestion-eau' 
  },
  { 
    id: 'plasturgie-ext-reseauxsecs', 
    label: 'RÉSEAUX SECS', 
    scope: 'exterieur', 
    division: 'plasturgie',
    desc: 'Gaines et structures pour la protection des réseaux secs.', 
    details: ['Protection des ouvrages'],
    targetSubCat: 'gestion-eau' 
  },
  { 
    id: 'plasturgie-ext-consommables', 
    label: 'CONSOMMABLES', 
    scope: 'exterieur', 
    division: 'plasturgie',
    desc: 'Équipements de protection individuelle pour le chantier.', 
    details: ['EPI'],
    targetSubCat: 'gestion-eau' 
  }
]

const categories = [
  { id: 'tous', label: 'Toutes les divisions' },
  { id: 'peinture', label: 'Division Peinture' },
  { id: 'plasturgie', label: 'Division Plasturgie' },
]

export default function CataloguePage() {
  const [search, setSearch] = useState('')
  const [activeCategorie, setActiveCategorie] = useState('tous') // Defaults to 'tous' to show all solutions by default
  const [activeSousCategorie, setActiveSousCategorie] = useState('')
  const [activeScope, setActiveScope] = useState<'interieur' | 'exterieur'>('interieur')
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null)

  // Sync category and subcat filters when a solution card is clicked
  const selectSolutionFilter = (solutionId: string, subCat: string, division: string) => {
    if (selectedSolution === solutionId) {
      setSelectedSolution(null)
      setActiveSousCategorie('')
    } else {
      setSelectedSolution(solutionId)
      setActiveSousCategorie(subCat)
      setActiveCategorie(division)
    }
  }

  const filteredProduits = useMemo(() => {
    return produits.filter((p) => {
      const matchSearch = search === '' ||
        p.nom.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.type.toLowerCase().includes(search.toLowerCase()) ||
        p.applications.some(a => a.toLowerCase().includes(search.toLowerCase()))

      const matchCategorie = activeCategorie === 'tous' || p.categorie === activeCategorie
      const matchSous = activeSousCategorie === '' || p['sous-categorie'] === activeSousCategorie

      return matchSearch && matchCategorie && matchSous
    })
  }, [search, activeCategorie, activeSousCategorie])

  // Get active solutions matching BOTH the selected Division and Scope (Intérieur/Extérieur)
  const activeSolutions = useMemo(() => {
    return solutionsList.filter(sol => {
      const matchScope = sol.scope === activeScope
      const matchDiv = activeCategorie === 'tous' || sol.division === activeCategorie
      return matchScope && matchDiv
    })
  }, [activeScope, activeCategorie])

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. HERO PAGE CATALOGUE (COLOR BLOCK BACKGROUND) ────────────────── */}
      <section className="relative pt-28 pb-14 bg-[#e8eff5] border-b border-brand-light-gray/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
            PORTAIL TECHNIQUE UNIFIÉ
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide uppercase leading-none text-brand-ink mb-4">
            MATÉRIAUX & <br />
            <span className="text-brand-blue">SOLUTIONS DU BTP</span>
          </h1>
          <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed max-w-xl border-l-2 border-brand-cyan pl-6">
            L'ensemble de nos gammes de finitions chimiques et d'extrusion de conduites plastiques regroupé au sein d'un catalogue unifié et structuré par usages de chantiers.
          </p>
        </div>
      </section>

      {/* ── 2. SECTION SOLUTIONS (INTÉRIEUR / EXTÉRIEUR TABS) ──────────────── */}
      <section className="py-20 bg-brand-concrete border-b border-brand-light-gray bg-dot-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-2">
                ORIENTATION DES RÉSULTATS PAR CONFIGURATION
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-brand-ink uppercase tracking-wide leading-none">
                NOS SOLUTIONS TECHNIQUES
              </h2>
            </div>
            
            <div className="flex flex-wrap gap-4 items-center self-start lg:self-auto">
              {/* Scope Switcher (Intérieur / Extérieur) */}
              <div className="flex bg-white border border-brand-light-gray p-1 relative">
                <button
                  onClick={() => { setActiveScope('interieur'); setSelectedSolution(null); setActiveSousCategorie('') }}
                  className={`flex items-center gap-2 px-5 py-2.5 font-sans text-xs font-semibold relative transition-colors duration-300 z-10 ${
                    activeScope === 'interieur' ? 'text-white' : 'text-brand-steel hover:text-brand-ink'
                  }`}
                >
                  {activeScope === 'interieur' && (
                    <motion.div
                      layoutId="activeScopeTab"
                      className="absolute inset-0 bg-brand-blue shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Home className="w-3.5 h-3.5" />
                    <span>INTÉRIEUR</span>
                  </span>
                </button>
                <button
                  onClick={() => { setActiveScope('exterieur'); setSelectedSolution(null); setActiveSousCategorie('') }}
                  className={`flex items-center gap-2 px-5 py-2.5 font-sans text-xs font-semibold relative transition-colors duration-300 z-10 ${
                    activeScope === 'exterieur' ? 'text-white' : 'text-brand-steel hover:text-brand-ink'
                  }`}
                >
                  {activeScope === 'exterieur' && (
                    <motion.div
                      layoutId="activeScopeTab"
                      className="absolute inset-0 bg-brand-blue shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5" />
                    <span>EXTÉRIEUR</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Solutions Grid matching original structures */}
          {activeSolutions.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {activeSolutions.map((sol) => {
                const isSelected = selectedSolution === sol.id
                return (
                  <div
                    key={sol.id}
                    onClick={() => selectSolutionFilter(sol.id, sol.targetSubCat, sol.division)}
                    className={`bg-white border cursor-pointer p-6 flex flex-col justify-between min-h-[310px] relative group transition-all duration-300 ${
                      isSelected ? 'border-brand-cyan ring-1 ring-brand-cyan shadow-md' : 'border-brand-light-gray hover:border-brand-cyan shadow-sm'
                    }`}
                  >
                    {/* Architectural corner crosshairs */}
                    <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />
                    <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />
                    <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />
                    <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />

                    <div>
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <div className="font-display text-lg text-brand-ink uppercase tracking-wide group-hover:text-brand-cyan transition-colors leading-tight">
                          {sol.label}
                        </div>
                        <div className="font-condensed text-[8px] font-bold text-brand-steel border border-brand-light-gray px-2 py-0.5 uppercase tracking-wider shrink-0">
                          {sol.division}
                        </div>
                      </div>
                      <p className="font-sans text-brand-steel text-xs leading-relaxed mb-4">
                        {sol.desc}
                      </p>

                      {/* Monospace detail subcategories from Joomla */}
                      {sol.details && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {sol.details.map((det) => (
                            <span 
                              key={det}
                              className="font-mono text-[9px] font-bold tracking-wider text-brand-steel/80 bg-brand-concrete border border-brand-light-gray/30 px-2 py-0.5 uppercase"
                            >
                              {det}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-brand-light-gray/60 mt-6 text-[11px] font-condensed font-black tracking-widest text-brand-blue group-hover:text-brand-cyan transition-colors uppercase">
                      <span>{isSelected ? 'FILTRE ACTIF' : 'FILTRER'}</span>
                      <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isSelected ? 'rotate-90 text-brand-cyan' : ''}`} />
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white border border-brand-light-gray p-8 text-brand-steel text-xs uppercase tracking-wider font-bold">
              Aucune solution technique pour ce filtre.
            </div>
          )}

        </div>
      </section>

      {/* ── 3. CATALOGUE ET FILTRES PRODUITS ────────────────────────────────── */}
      <section className="py-24 bg-brand-concrete relative border-b border-brand-light-gray/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-12">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-2">
              LISTE DES PRODUITS DISPONIBLES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-brand-ink uppercase tracking-wide">
              LE CATALOGUE PRODUITS
            </h2>
          </div>

          {/* Search bar & Category filter line */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between mb-8 pb-6 border-b border-brand-light-gray/60">
            
            {/* Category tabs switcher */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = activeCategorie === cat.id
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategorie(cat.id); setActiveSousCategorie(''); setSelectedSolution(null) }}
                    className={`px-5 py-2.5 font-sans text-xs font-semibold relative transition-colors duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'bg-white text-brand-steel border border-brand-light-gray hover:bg-brand-concrete hover:text-brand-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeCategoryTab"
                        className="absolute inset-0 bg-brand-blue shadow-sm"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">
                      {cat.label.toUpperCase()}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Search Input bar */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-steel/60" />
              <input
                id="search-catalogue"
                type="text"
                placeholder="RECHERCHER UN MATÉRIAU, UN DIAMÈTRE..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white text-brand-ink placeholder-brand-steel/50 font-sans text-xs pl-12 pr-10 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
              />
              {search && (
                <button 
                  onClick={() => setSearch('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-steel hover:text-brand-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

          {/* Filter state helper alert banner */}
          {(selectedSolution || activeSousCategorie) && (
            <div className="bg-brand-blue/5 border-l-2 border-brand-cyan p-4 mb-8 flex justify-between items-center text-xs text-brand-blue">
              <div>
                <span className="font-bold">Filtre actif</span> : Affichage des produits de la solution sélectionnée.
              </div>
              <button 
                onClick={() => { setSelectedSolution(null); setActiveSousCategorie(''); setActiveCategorie('tous') }}
                className="font-bold hover:underline uppercase tracking-wider font-condensed"
              >
                Réinitialiser les filtres [X]
              </button>
            </div>
          )}

          {/* Products Grid */}
          {filteredProduits.length > 0 ? (
            <motion.div 
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProduits.map((produit) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    key={produit.id}
                  >
                    <ProductCard produit={produit as any} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-24 bg-white border border-brand-light-gray max-w-lg mx-auto p-8 shadow-sm">
              <HelpCircle className="w-12 h-12 text-brand-steel mx-auto mb-4 animate-pulse" />
              <h3 className="font-display text-2xl text-brand-ink uppercase mb-2">AUCUN MATÉRIAU TROUVÉ</h3>
              <p className="font-sans text-brand-steel text-xs leading-relaxed mb-6">
                Aucun produit ne correspond à ces filtres de recherche. Veuillez modifier vos filtres.
              </p>
              <button
                onClick={() => { setSearch(''); setActiveCategorie('tous'); setActiveSousCategorie(''); setSelectedSolution(null) }}
                className="bg-brand-blue text-white font-condensed font-black uppercase tracking-widest text-xs px-6 py-3.5 hover:bg-brand-cyan transition-colors rounded-none"
              >
                Réinitialiser
              </button>
            </div>
          )}

        </div>
      </section>

    </main>
  )
}
