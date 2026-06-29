'use client'

import Link from 'next/link'
import { ArrowRight, ChevronDown, Play } from 'lucide-react'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY
        heroRef.current.style.transform = `translateY(${scrollY * 0.4}px)`
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with parallax */}
      <div ref={heroRef} className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0 bg-gradient-to-br from-[#001A4D] via-[#003DA5] to-[#0055CC]" />
        {/* Animated geometric shapes */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-blue-400/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-orange-400/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Depuis plus de 15 ans en Côte d'Ivoire</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6">
              Le{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sippec-orange to-yellow-400">
                partenaire
              </span>
              {' '}que les pros préfèrent
            </h1>

            <p className="text-xl text-blue-200 leading-relaxed mb-10 max-w-xl">
              Peintures, tubes PVC/PE, cuves de stockage — SIPPEC vous garantit des solutions de qualité pour tous vos projets de construction en Côte d'Ivoire.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/catalogue"
                className="group flex items-center justify-center gap-3 bg-sippec-orange hover:bg-orange-500 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-200 hover:scale-105 shadow-xl shadow-orange-500/30"
              >
                Découvrir nos produits
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact"
                className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-200"
              >
                Demander un devis
              </Link>
            </div>
          </div>

          {/* Right side — Stats cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {[
              { value: '15+', label: "Années d'expertise", icon: '🏆', color: 'from-blue-500/20 to-blue-600/20' },
              { value: '200+', label: 'Références produits', icon: '🎨', color: 'from-orange-500/20 to-orange-600/20' },
              { value: '5000+', label: 'Clients satisfaits', icon: '🤝', color: 'from-green-500/20 to-green-600/20' },
              { value: '2', label: 'Univers métier', icon: '⚡', color: 'from-purple-500/20 to-purple-600/20' },
            ].map((stat, i) => (
              <div key={i}
                className={`bg-gradient-to-br ${stat.color} backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-blue-200 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile stats */}
        <div className="lg:hidden grid grid-cols-2 gap-3 mt-10">
          {[
            { value: '15+', label: "Années d'expertise" },
            { value: '5000+', label: 'Clients satisfaits' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center">
              <div className="text-3xl font-black text-white">{stat.value}</div>
              <div className="text-blue-200 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs font-medium tracking-wider uppercase">Découvrir</span>
        <ChevronDown className="w-5 h-5 text-white/40" />
      </div>
    </section>
  )
}
