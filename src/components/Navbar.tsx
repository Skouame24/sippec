'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Phone, FileText, GraduationCap, Compass, Briefcase, ArrowRight, Calculator, Paintbrush, Pipette, Shield } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Magnetic from '@/components/Magnetic'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showMegaMenu, setShowMegaMenu] = useState(false)
  const [showServicesMenu, setShowServicesMenu] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Hide the global Navbar on the intro splash page
  if (pathname === '/') return null

  // Determine active universe context
  const isPeinture = pathname.startsWith('/peintures')
  const isPlasturgie = pathname.startsWith('/plasturgie')
  const isCorporate = !isPeinture && !isPlasturgie

  const activeThemeColor = isPeinture ? 'text-brand-orange' : 'text-brand-cyan'
  const activeBgColor = isPeinture ? 'bg-brand-orange' : 'bg-brand-blue'
  const hoverColor = isPeinture ? 'hover:text-brand-orange' : 'hover:text-brand-cyan'
  const borderHighlightColor = isPeinture ? 'bg-brand-orange/80' : 'bg-brand-cyan/80'

  const logoRedirectHref = isPeinture ? '/peintures' : isPlasturgie ? '/plasturgie' : '/'

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
      ? 'bg-white/95 border-b border-brand-light-gray/60 shadow-sm'
      : 'bg-white/40 backdrop-blur-sm border-b border-brand-light-gray/20'
      }`}>
      
      {/* ── TOP UTILITY TOOLBAR ───────────────────────────────────────────── */}
      <div className="bg-[#051124] text-white/80 py-1.5 border-b border-white/5 text-[10px] tracking-wider uppercase font-semibold hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex gap-4">
            <Link href="/a-propos" className="hover:text-white transition-colors">Présentation</Link>
            <Link href="/reseau-commercial" className="hover:text-white transition-colors">Réseau Commercial</Link>
            <Link href="/carrieres" className="hover:text-white transition-colors">Carrières</Link>
          </div>
          
          {/* Active Space Switcher (Themed) */}
          <div className="flex items-center gap-1.5 bg-black/30 p-0.5 border border-white/10 rounded-none">
            <Link 
              href="/peintures" 
              className={`px-3 py-1 text-[9px] font-bold transition-all ${
                isPeinture 
                  ? 'bg-brand-orange text-white shadow-sm font-black' 
                  : 'hover:text-white'
              }`}
            >
              Espace Peinture
            </Link>
            <Link 
              href="/plasturgie" 
              className={`px-3 py-1 text-[9px] font-bold transition-all ${
                isPlasturgie 
                  ? 'bg-brand-blue text-white shadow-sm font-black' 
                  : 'hover:text-white'
              }`}
            >
              Espace Plasturgie
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">

          {/* Logo & Brand */}
          <Link href={logoRedirectHref} className="flex items-center gap-3 group shrink-0">
            <img
              src="/logo.svg"
              alt="SIPPEC"
              className="h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 h-full">

            {/* Direct Catalogue Link */}
            <Link
              href="/catalogue"
              className={`flex items-center px-4 py-2 font-sans text-[13px] font-medium text-brand-ink/80 ${hoverColor} transition-colors`}
            >
              Catalogue
            </Link>

            {/* Solutions Dropdown Menu (Contextual) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 font-sans text-[13px] tracking-wide font-medium text-brand-ink/80 ${hoverColor} transition-colors relative h-full`}
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 opacity-55 transition-transform duration-300 ${showMegaMenu ? 'rotate-180 text-brand-cyan' : ''}`} />
                <span className={`absolute bottom-0 left-4 right-4 h-[1.5px] ${borderHighlightColor} transition-transform duration-300 origin-left ${showMegaMenu ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>

              {/* Full-width Mega Menu Dropdown */}
              <AnimatePresence>
                {showMegaMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.99, x: '-40%' }}
                    animate={{ opacity: 1, y: 0, scale: 1, x: '-40%' }}
                    exit={{ opacity: 0, y: -6, scale: 0.99, x: '-40%' }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-[calc(100%-1px)] left-1/2 w-[80vw] max-w-4xl bg-white border border-brand-light-gray shadow-xl p-8 rounded-none z-50 origin-top"
                  >
                    <div className="grid grid-cols-12 gap-8 items-stretch">

                      {/* Column 1: Peinture (Visible in Paint and Corporate mode) */}
                      {(isPeinture || isCorporate) && (
                        <div className={`col-span-12 ${isCorporate ? 'md:col-span-4 border-r border-brand-light-gray/40' : 'md:col-span-6'} pr-6 flex flex-col justify-between`}>
                          <div>
                            <span className="font-display text-base text-brand-blue tracking-wider block mb-1">01. DIVISION PEINTURE</span>
                            <span className="font-sans text-[9px] font-bold text-brand-orange uppercase tracking-widest block mb-4">REVÊTEMENTS & DÉCORATION</span>
                            <p className="font-sans text-brand-steel text-xs leading-relaxed mb-6">
                              Peintures premium (Royal & Champion), enduits de lissage et protections industrielles.
                            </p>

                            <div className="space-y-3.5">
                              {[
                                ['Solutions Intérieures', '/catalogue?categorie=peinture&sous=revetement-interieur'],
                                ['Solutions Extérieures', '/catalogue?categorie=peinture&sous=revetement-exterieur'],
                                ['Anticorrosion & Industrie', '/catalogue?categorie=peinture&sous=anticorrosion'],
                              ].map(([lbl, url]) => (
                                <Link key={lbl} href={url} className="font-sans text-[12px] text-brand-ink/80 hover:text-brand-orange font-medium block transition-colors">
                                  {lbl}
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="mt-8 pt-4 border-t border-brand-light-gray/30">
                            <Link href="/catalogue?categorie=peinture" className="group inline-flex items-center gap-2 font-sans text-[11px] text-brand-steel hover:text-brand-orange transition-colors">
                              <FileText className="w-3.5 h-3.5 opacity-60" />
                              <span>Fiches Techniques Peinture</span>
                            </Link>
                          </div>
                        </div>
                      )}

                      {/* Column 2: Plasturgie (Visible in Plasturgy and Corporate mode) */}
                      {(isPlasturgie || isCorporate) && (
                        <div className={`col-span-12 ${isCorporate ? 'md:col-span-4 border-r border-brand-light-gray/40' : 'md:col-span-6'} pr-6 flex flex-col justify-between`}>
                          <div>
                            <span className="font-display text-base text-brand-blue tracking-wider block mb-1">02. DIVISION PLASTURGIE</span>
                            <span className="font-sans text-[9px] font-bold text-brand-cyan uppercase tracking-widest block mb-4">CONDUITS & STOCKAGE</span>
                            <p className="font-sans text-brand-steel text-xs leading-relaxed mb-6">
                              Extrusion de tubes PVC/PE pour les réseaux et cuves de stockage de 200L à 5000L.
                            </p>

                            <div className="space-y-3.5">
                              {[
                                ['Tubes PVC & Accessoires', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                                ['Réseaux PE Alimentaires', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                                ['Cuves de Stockage d\'eau', '/catalogue?categorie=plasturgie&sous=stockage-eau'],
                              ].map(([lbl, url]) => (
                                <Link key={lbl} href={url} className="font-sans text-[12px] text-brand-ink/80 hover:text-brand-cyan font-medium block transition-colors">
                                  {lbl}
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="mt-8 pt-4 border-t border-brand-light-gray/30">
                            <Link href="/catalogue?categorie=plasturgie" className="group inline-flex items-center gap-2 font-sans text-[11px] text-brand-steel hover:text-brand-cyan transition-colors">
                              <FileText className="w-3.5 h-3.5 opacity-60" />
                              <span>Fiches Techniques PVC</span>
                            </Link>
                          </div>
                        </div>
                      )}

                      {/* Column 3: Resources & Corporate info */}
                      {isCorporate && (
                        <div className="col-span-12 md:col-span-4 flex flex-col justify-between pl-2">
                          <div className="border border-brand-light-gray bg-brand-concrete/50 p-5">
                            <span className="text-brand-cyan block mb-2">
                              <GraduationCap className="w-5 h-5" />
                            </span>
                            <span className="font-display text-base text-brand-ink tracking-wider block mb-1">SIPPEC ACADÉMIE</span>
                            <p className="font-sans text-brand-steel text-[11px] leading-relaxed mb-4">
                              Centre de formation technique gratuit. Nous qualifions les peintres et plombiers locaux.
                            </p>
                            <Link href="/academie#inscription" className="font-sans text-[11px] font-bold text-brand-cyan hover:text-brand-blue flex items-center gap-1">
                              <span>S'inscrire</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>

                          {/* Secondary corporate sublinks */}
                          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-6 border-t border-brand-light-gray/30">
                            {([
                              ['Réseau Commercial', '/reseau-commercial', Compass],
                              ['Simulateur de teintes', '/simulateur', Paintbrush],
                              ['Calculateur matières', '/calculateur', Calculator],
                              ['Carrières', '/carrieres', Briefcase],
                            ] as [string, string, any][]).map(([lbl, url, Icon]) => (
                              <Link key={lbl} href={url} className="flex items-center gap-2 font-sans text-[11px] text-brand-steel hover:text-brand-cyan transition-colors">
                                <Icon className="w-3.5 h-3.5 opacity-60" />
                                <span>{lbl}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Contextual Resources side panel when in Pintures or Plasturgie specifically */}
                      {!isCorporate && (
                        <div className="col-span-12 md:col-span-6 flex flex-col justify-between pl-4 border-l border-brand-light-gray/40">
                          <div className="bg-brand-concrete/60 p-6 border border-brand-light-gray/70">
                            <h4 className="font-display text-md text-brand-ink uppercase mb-2">Outils interactifs</h4>
                            <p className="font-sans text-brand-steel text-xs leading-relaxed mb-6">
                              {isPeinture 
                                ? 'Estimez vos quantités de pots requis et simulez des accords de teintes sur nos plans SVG.'
                                : 'Accédez aux abaques techniques et dimensions de conditionnement d\'usine.'
                              }
                            </p>
                            <div className="flex flex-col gap-3">
                              {isPeinture ? (
                                <>
                                  <Link href="/simulateur" className="inline-flex items-center gap-2 text-xs font-bold text-brand-orange hover:underline">
                                    <Paintbrush className="w-4 h-4" /> <span>Ouvrir le simulateur de couleurs</span>
                                  </Link>
                                  <Link href="/calculateur" className="inline-flex items-center gap-2 text-xs font-bold text-brand-orange hover:underline">
                                    <Calculator className="w-4 h-4" /> <span>Calculateur de peinture</span>
                                  </Link>
                                </>
                              ) : (
                                <Link href="/garanties" className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue hover:underline">
                                  <Shield className="w-4 h-4 text-brand-cyan" /> <span>Certificats qualité & R&D</span>
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct pages */}
            <Link
              href="/a-propos"
              className={`flex items-center px-4 py-2 font-sans text-[13px] font-medium text-brand-ink/80 ${hoverColor} transition-colors`}
            >
              Notre histoire
            </Link>

            {/* Services Dropdown Menu */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setShowServicesMenu(true)}
              onMouseLeave={() => setShowServicesMenu(false)}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 font-sans text-[13px] tracking-wide font-medium text-brand-ink/80 ${hoverColor} transition-colors relative h-full cursor-pointer`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 opacity-55 transition-transform duration-300 ${showServicesMenu ? 'rotate-180 text-brand-cyan' : ''}`} />
                <span className={`absolute bottom-0 left-4 right-4 h-[1.5px] ${borderHighlightColor} transition-transform duration-300 origin-left ${showServicesMenu ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>

              <AnimatePresence>
                {showServicesMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-[calc(100%-1px)] left-0 w-52 bg-white border border-brand-light-gray shadow-xl p-4 z-50 origin-top-left"
                  >
                    <div className="flex flex-col gap-2.5">
                      <Link 
                        href="/garanties" 
                        className={`font-sans text-[12px] text-brand-ink/85 ${hoverColor} font-medium block transition-colors`}
                      >
                        Les garanties Sippec
                      </Link>
                      <Link 
                        href="/academie" 
                        className={`font-sans text-[12px] text-brand-ink/85 ${hoverColor} font-medium block transition-colors`}
                      >
                        Sippec Académie
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/reseau-commercial"
              className={`flex items-center px-4 py-2 font-sans text-[13px] font-medium text-brand-ink/80 ${hoverColor} transition-colors`}
            >
              Réseau commercial
            </Link>

            <Link
              href="/carrieres"
              className={`flex items-center px-4 py-2 font-sans text-[13px] font-medium text-brand-ink/80 ${hoverColor} transition-colors`}
            >
              Carrières
            </Link>
          </nav>

          {/* CTA / Phone */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="tel:+22527217547"
              className={`hidden md:flex items-center gap-2 font-sans text-[12px] font-semibold text-brand-steel ${hoverColor} transition-colors`}
            >
              <Phone className="w-3.5 h-3.5 opacity-60" />
              <span>+225 27 21 75 47</span>
            </a>

            <Magnetic strength={0.4}>
              <Link
                href="/contact"
                className={`hidden md:block ${activeBgColor} text-white font-sans text-xs font-semibold px-5 py-2 transition-all duration-300 shadow-sm`}
              >
                Contact
              </Link>
            </Magnetic>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-1.5 text-brand-ink hover:text-brand-cyan transition-colors"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-brand-concrete border-b border-brand-light-gray shadow-lg overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              
              {/* Universe switcher inside mobile view */}
              <div className="grid grid-cols-2 gap-2 border-b border-brand-light-gray/40 pb-4 mb-2">
                <Link 
                  href="/peintures"
                  onClick={() => setOpen(false)}
                  className={`text-center py-2 text-xs font-bold font-condensed tracking-widest border uppercase transition-colors ${
                    isPeinture ? 'bg-brand-orange text-white border-brand-orange' : 'border-brand-light-gray text-brand-steel bg-white'
                  }`}
                >
                  Espace Peinture
                </Link>
                <Link 
                  href="/plasturgie"
                  onClick={() => setOpen(false)}
                  className={`text-center py-2 text-xs font-bold font-condensed tracking-widest border uppercase transition-colors ${
                    isPlasturgie ? 'bg-brand-blue text-white border-brand-blue' : 'border-brand-light-gray text-brand-steel bg-white'
                  }`}
                >
                  Espace Plasturgie
                </Link>
              </div>

              <div className="border-b border-brand-light-gray/40 py-2">
                <Link
                  href="/catalogue"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-1.5 font-display text-sm text-brand-blue uppercase tracking-wider font-bold"
                >
                  Catalogue Produits
                </Link>
              </div>

              {/* Peinture solutions section */}
              {(isPeinture || isCorporate) && (
                <div className="border-b border-brand-light-gray/40 py-1">
                  <span className="block px-4 py-1 font-display text-sm text-brand-blue uppercase tracking-wider">
                    01. Division Peinture
                  </span>
                  <div className="pl-6 space-y-2 pb-2">
                    {[
                      ['Solutions Intérieures', '/catalogue?categorie=peinture&sous=revetement-interieur'],
                      ['Solutions Extérieures', '/catalogue?categorie=peinture&sous=revetement-exterieur'],
                      ['Anticorrosion', '/catalogue?categorie=peinture&sous=anticorrosion'],
                    ].map(([lbl, url]) => (
                      <Link key={lbl} href={url} onClick={() => setOpen(false)} className="block px-4 py-1 font-sans text-[12px] text-brand-steel hover:text-brand-orange">
                        {lbl}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Plasturgie solutions section */}
              {(isPlasturgie || isCorporate) && (
                <div className="border-b border-brand-light-gray/40 py-1">
                  <span className="block px-4 py-1 font-display text-sm text-brand-blue uppercase tracking-wider">
                    02. Division Plasturgie
                  </span>
                  <div className="pl-6 space-y-2 pb-2">
                    {[
                      ['Tubes PVC', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                      ['Réseaux PE', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                      ['Cuves de Stockage', '/catalogue?categorie=plasturgie&sous=stockage-eau'],
                    ].map(([lbl, url]) => (
                      <Link key={lbl} href={url} onClick={() => setOpen(false)} className="block px-4 py-1 font-sans text-[12px] text-brand-steel hover:text-brand-cyan">
                        {lbl}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Services section */}
              <div className="border-b border-brand-light-gray/40 py-1">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-2 font-display text-sm text-brand-blue uppercase tracking-wider cursor-pointer"
                >
                  <span>03. Les Services SIPPEC</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180 text-brand-cyan' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="pl-6 space-y-2 pb-2 overflow-hidden"
                    >
                      <Link 
                        href="/garanties" 
                        onClick={() => { setOpen(false); setMobileServicesOpen(false); }}
                        className="block px-4 py-1.5 font-sans text-[12px] text-brand-steel hover:text-brand-cyan"
                      >
                        Les garanties Sippec
                      </Link>
                      <Link 
                        href="/academie" 
                        onClick={() => { setOpen(false); setMobileServicesOpen(false); }}
                        className="block px-4 py-1.5 font-sans text-[12px] text-brand-steel hover:text-brand-cyan"
                      >
                        Sippec Académie
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="py-2 border-b border-brand-light-gray/40">
                <Link
                  href="/a-propos"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 font-sans text-[14px] font-medium text-brand-ink hover:text-brand-cyan"
                >
                  Notre histoire
                </Link>
                <Link
                  href="/reseau-commercial"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 font-sans text-[14px] font-medium text-brand-ink hover:text-brand-cyan"
                >
                  Réseau commercial
                </Link>
                <Link
                  href="/carrieres"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 font-sans text-[14px] font-medium text-brand-ink hover:text-brand-cyan"
                >
                  Carrières
                </Link>
              </div>

              <div className="pt-4 px-4">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={`block text-center ${activeBgColor} text-white font-sans text-xs font-semibold py-2.5`}
                >
                  Demander un devis
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
