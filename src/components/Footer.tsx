'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Share2, Play, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  const pathname = usePathname()
  if (pathname === '/') return null

  return (
    <footer className="bg-brand-ink text-brand-concrete border-t border-brand-light-gray/20">

      {/* ── Trust Bar — Credibility signals for B2B ──────────────────────── */}
      <div className="bg-brand-dark-navy border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-8 gap-y-2">
            {[
              { icon: '🏆', label: 'ISO 9001:2015', sub: 'Qualité industrielle certifiée' },
              { icon: '✅', label: 'CODINORM', sub: 'Normes ivoiriennes' },
              { icon: '📦', label: '50 000 m² de stock', sub: 'Plateforme logistique Yopougon' },
              { icon: '🌍', label: 'Export UEMOA', sub: '9 pays d\'Afrique de l\'Ouest' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2.5">
                <span className="text-base">{item.icon}</span>
                <div>
                  <span className="font-condensed text-[11px] font-black tracking-widest text-white uppercase block leading-none">{item.label}</span>
                  <span className="font-sans text-[9px] text-white/45 block">{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Industrial CTA Band - Solid Dark Navy Background */}
      <div className="bg-brand-navy border-b border-white/15 relative overflow-hidden">
        {/* Decorative blueprint line */}
        <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-white/5 pointer-events-none" />
        <div className="absolute top-0 bottom-0 left-[80%] w-[1px] bg-white/5 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-1">
                CONTACT DIVISION PRO
              </span>
              <h3 className="font-display text-3xl md:text-4xl tracking-wider text-white uppercase leading-none mb-3">
                UN PROJET INDUSTRIEL OU DE BÂTIMENT ?
              </h3>
              <p className="font-sans text-brand-concrete/70 text-xs sm:text-sm">
                Nos conseillers techniques et chargés d'affaires B2B se déplacent sur vos chantiers partout en Côte d'Ivoire.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto shrink-0">
              <Link href="/contact"
                className="group flex items-center justify-between sm:justify-center gap-6 bg-brand-orange text-white font-condensed font-black uppercase tracking-widest text-xs px-8 py-4 hover:bg-white hover:text-brand-ink transition-colors duration-300 rounded-none w-full sm:w-auto"
              >
                Demander un devis <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </Link>
              <a href="tel:+22527217547"
                className="flex items-center justify-between sm:justify-center gap-6 border border-white/20 hover:border-white/50 text-white font-condensed font-black uppercase tracking-widest text-xs px-8 py-4 transition-colors duration-300 rounded-none w-full sm:w-auto"
              >
                Nous appeler
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer - Grid of catalog directories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand block */}
          <div className="lg:col-span-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <img src="/logo.svg" alt="SIPPEC" className="h-8 w-auto object-contain brightness-0 invert" />
              </div>
              <p className="font-sans text-brand-concrete/60 text-xs leading-relaxed mb-6">
                Société Industrielle de Produits Plastiques et Chimiques. Votre partenaire matériel certifié de confiance depuis plus de 15 ans à Abidjan.
              </p>
            </div>

            {/* Social icons in blueprint style */}
            <div className="flex gap-2">
              <a href="https://www.facebook.com/sippec" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 border border-white/10 hover:border-brand-orange flex items-center justify-center transition-colors bg-white/5 hover:bg-brand-orange"
              >
                <Share2 className="w-3.5 h-3.5 text-white" />
              </a>
              <a href="https://www.youtube.com/channel/UCwqDaLe-LliuhIkGnF2OSRQ" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 border border-white/10 hover:border-brand-orange flex items-center justify-center transition-colors bg-white/5 hover:bg-brand-orange"
              >
                <Play className="w-3.5 h-3.5 text-white" />
              </a>
            </div>
          </div>

          {/* Directory column: Peinture */}
          <div>
            <h4 className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase mb-5">
              DIVISION PEINTURE
            </h4>
            <ul className="space-y-3">
              {[
                ['Solutions Intérieur', '/catalogue?categorie=peinture&sous=revetement-interieur'],
                ['Solutions Extérieur', '/catalogue?categorie=peinture&sous=revetement-exterieur'],
                ['Anticorrosion', '/catalogue?categorie=peinture&sous=anticorrosion'],
                ['Traitement de Surface', '/catalogue?categorie=peinture&sous=traitement-surface'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="font-condensed text-[12px] uppercase tracking-wider text-brand-concrete/75 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Directory column: Plasturgie */}
          <div>
            <h4 className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase mb-5">
              DIVISION PLASTURGIE
            </h4>
            <ul className="space-y-3">
              {[
                ['Tubes PVC Pression', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                ['Tubes PE Alimentaire', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                ['Cuves de Stockage d\'eau', '/catalogue?categorie=plasturgie&sous=stockage-eau'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="font-condensed text-[12px] uppercase tracking-wider text-brand-concrete/75 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Directory column: Corporate / Useful Links */}
          <div>
            <h4 className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase mb-5">
              LIENS UTILES
            </h4>
            <ul className="space-y-3">
              {[
                ['Notre histoire', '/a-propos'],
                ['Réseau Commercial', '/reseau-commercial'],
                ['Carrières', '/carrieres'],
                ['Calculateur Peinture', '/calculateur'],
                ['Nous contacter', '/contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="font-condensed text-[12px] uppercase tracking-wider text-brand-concrete/75 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Directory column: Contact & HQ */}
          <div>
            <h4 className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase mb-5">
              SIÈGE SOCIAL
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                <span className="font-condensed text-[12px] uppercase tracking-wider text-brand-concrete/75">
                  Route de NDOTRE, Yopougon, Abidjan, CI
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <a href="tel:+2252721754700" className="font-condensed text-[12px] uppercase tracking-wider text-brand-concrete/75 hover:text-white transition-colors">
                  +225 27 21 75 47 00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <a href="mailto:contact@sippec.ci" className="font-condensed text-[12px] uppercase tracking-wider text-brand-concrete/75 hover:text-white transition-colors">
                  contact@sippec.ci
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom copyright band */}
      <div className="border-t border-white/5 bg-black/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-condensed text-[10px] tracking-wider text-brand-steel uppercase font-bold">
            © {new Date().getFullYear()} SIPPEC. Tous droits réservés.
          </p>
          <p className="font-condensed text-[10px] tracking-widest text-brand-steel uppercase">
            SOCIÉTÉ INDUSTRIELLE DE PRODUITS PLASTIQUES ET CHIMIQUES — R.C. ABIDJAN
          </p>
        </div>
      </div>

    </footer>
  )
}
