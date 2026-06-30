'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'

interface Produit {
  id: string
  slug: string
  nom: string
  categorie: string
  type: string
  description: string
  applications: string[]
  conditionnements: string[]
  image: string
  badge?: string
  caracteristiques: Record<string, string>
}

interface ProductCardProps {
  produit: Produit
  variant?: 'default' | 'featured'
}

export default function ProductCard({ produit, variant = 'default' }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false })

  const categoryColor = produit.categorie === 'peinture'
    ? 'from-brand-blue to-brand-cyan-vibrant'
    : 'from-brand-blue to-brand-cyan'

  const categoryBorder = produit.categorie === 'peinture'
    ? 'border-brand-blue text-brand-blue bg-brand-blue/5'
    : 'border-brand-cyan text-brand-cyan bg-brand-cyan/5'

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  const handleMouseLeave = () => setSpotlight(s => ({ ...s, active: false }))

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative bg-brand-concrete border border-brand-light-gray overflow-hidden hover:border-brand-cyan hover:-translate-y-1.5 hover:shadow-md transition-all duration-500 ease-out flex flex-col justify-between h-full rounded-none ${
        variant === 'featured' ? 'border-2 border-brand-cyan' : ''
      }`}
    >
      {/* ── Hover Spotlight (Vercel-style) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: spotlight.active
            ? `radial-gradient(220px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0,168,230,0.07) 0%, transparent 75%)`
            : 'none',
        }}
      />

      {/* Image & Badges */}
      <div className="relative h-56 overflow-hidden bg-brand-light-gray">
        <img
          src={produit.image}
          alt={produit.nom}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            target.parentElement!.classList.add(`bg-gradient-to-br`, ...categoryColor.split(' '))
          }}
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-brand-dark-navy/5 pointer-events-none" />

        {/* Dynamic Badge */}
        {produit.badge && (
          <div className="absolute top-4 left-4 bg-brand-cyan text-white font-condensed font-black uppercase text-[9px] tracking-widest px-3 py-1 shadow-md">
            {produit.badge}
          </div>
        )}

        {/* Category tag */}
        <div className="absolute top-4 right-4">
          <span className={`font-condensed text-[9px] font-bold uppercase tracking-widest border px-2.5 py-1 ${categoryBorder} backdrop-blur-sm bg-brand-concrete/90`}>
            {produit.categorie === 'peinture' ? 'PEINTURE' : 'PLASTURGIE'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between relative z-20">
        <div className="mb-4">
          <p className="font-condensed text-[10px] text-brand-steel font-bold uppercase tracking-widest mb-1.5">
            {produit.type}
          </p>
          <h3 className="font-display text-2xl text-brand-ink tracking-wide uppercase group-hover:text-brand-cyan transition-colors">
            {produit.nom}
          </h3>
          <p className="font-sans text-brand-steel text-xs leading-relaxed mt-2.5 line-clamp-2">
            {produit.description}
          </p>
        </div>

        <div>
          {/* Applications list */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {produit.applications.slice(0, 2).map((app) => (
              <span key={app} className="font-condensed text-[9px] uppercase tracking-wider text-brand-steel bg-brand-light-gray/60 px-2 py-0.5 font-bold">
                {app}
              </span>
            ))}
          </div>

          {/* Conditionnements */}
          <div className="flex flex-wrap gap-1.5 mb-6 border-t border-brand-light-gray/40 pt-3">
            {produit.conditionnements.slice(0, 3).map((cond) => (
              <span key={cond} className="font-condensed text-[9px] font-black uppercase tracking-widest text-brand-ink bg-white border border-brand-light-gray px-2 py-0.5">
                {cond}
              </span>
            ))}
          </div>

          {/* CTA with btn-glow */}
          <Link
            href={`/catalogue/${produit.slug}`}
            className="btn-glow flex items-center justify-between w-full border border-brand-light-gray hover:border-brand-cyan text-brand-ink hover:text-white font-condensed font-black uppercase tracking-widest text-[10px] px-4 py-3 transition-colors bg-white hover:bg-brand-blue"
          >
            <span>Fiche technique</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300 ease-out" />
          </Link>
        </div>

      </div>

    </div>
  )
}
