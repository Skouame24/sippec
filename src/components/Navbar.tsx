'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'

const navLinks = [
  {
    label: 'Peinture',
    href: '/catalogue?categorie=peinture',
    sub: [
      { label: 'Solutions Intérieur', href: '/catalogue?categorie=peinture&sous=revetement-interieur' },
      { label: 'Solutions Extérieur', href: '/catalogue?categorie=peinture&sous=revetement-exterieur' },
      { label: 'Anticorrosion', href: '/catalogue?categorie=peinture&sous=anticorrosion' },
      { label: 'Traitement de Surface', href: '/catalogue?categorie=peinture&sous=traitement-surface' },
    ]
  },
  {
    label: 'Plasturgie',
    href: '/catalogue?categorie=plasturgie',
    sub: [
      { label: 'Gestion de l\'Eau', href: '/catalogue?categorie=plasturgie&sous=gestion-eau' },
      { label: 'Stockage d\'Eau', href: '/catalogue?categorie=plasturgie&sous=stockage-eau' },
    ]
  },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-sippec-blue to-blue-700 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-sm">S</span>
            </div>
            <div>
              <span className={`font-black text-xl tracking-tight transition-colors ${scrolled ? 'text-sippec-blue' : 'text-white'}`}>
                SIPPEC
              </span>
              <div className={`text-xs font-medium transition-colors ${scrolled ? 'text-gray-500' : 'text-blue-200'}`}>
                Côte d'Ivoire
              </div>
            </div>
          </Link>

          {/* Nav Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group"
                onMouseEnter={() => link.sub && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    scrolled
                      ? 'text-gray-700 hover:text-sippec-blue hover:bg-blue-50'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                  {link.sub && <ChevronDown className="w-3 h-3 opacity-60" />}
                </Link>

                {/* Dropdown */}
                {link.sub && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-150">
                    {link.sub.map((sub) => (
                      <Link key={sub.label} href={sub.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:text-sippec-blue hover:bg-blue-50 transition-colors mx-1 rounded-xl"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile */}
          <div className="flex items-center gap-3">
            <a href="tel:+22527217547" className={`hidden md:flex items-center gap-2 text-sm font-semibold transition-colors ${
              scrolled ? 'text-sippec-orange hover:text-orange-600' : 'text-orange-300 hover:text-white'
            }`}>
              <Phone className="w-4 h-4" />
              <span className="hidden lg:block">+225 27 21 75 47 00</span>
            </a>
            <Link href="/contact"
              className="hidden md:block bg-sippec-orange hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 hover:scale-105 shadow-md hover:shadow-orange-200"
            >
              Devis gratuit
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className={`lg:hidden p-2 rounded-xl transition-colors ${scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-gray-700 font-semibold hover:text-sippec-blue hover:bg-blue-50 rounded-xl transition-colors"
                >
                  {link.label}
                </Link>
                {link.sub && (
                  <div className="ml-4 space-y-1">
                    {link.sub.map((sub) => (
                      <Link key={sub.label} href={sub.href}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-500 hover:text-sippec-blue hover:bg-blue-50 rounded-xl transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 border-t border-gray-100">
              <Link href="/contact"
                onClick={() => setOpen(false)}
                className="block text-center bg-sippec-orange text-white px-5 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors"
              >
                Demander un devis gratuit
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
