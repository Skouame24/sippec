import Link from 'next/link'
import { Facebook, Youtube, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* CTA Band */}
      <div className="bg-gradient-to-r from-sippec-blue via-blue-700 to-sippec-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                Un projet ? Parlons-en !
              </h3>
              <p className="text-blue-200 text-lg">
                Notre équipe vous accompagne de la conception à la réalisation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact"
                className="bg-white text-sippec-blue px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                Demander un devis <ArrowUpRight className="w-5 h-5" />
              </Link>
              <a href="tel:+22527217547"
                className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <Phone className="w-5 h-5" /> Nous appeler
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-sippec-blue to-blue-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-sm">S</span>
              </div>
              <span className="font-black text-2xl text-white">SIPPEC</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Société Industrielle de Produits Plastiques et Chimiques. Votre partenaire de confiance depuis plus de 15 ans en Côte d'Ivoire.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/sippec" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-sippec-blue rounded-xl flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="https://www.youtube.com/channel/UCwqDaLe-LliuhIkGnF2OSRQ" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-xl flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Peinture */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Peinture</h4>
            <ul className="space-y-2">
              {[
                ['Solutions Intérieur', '/catalogue?categorie=peinture&sous=revetement-interieur'],
                ['Solutions Extérieur', '/catalogue?categorie=peinture&sous=revetement-exterieur'],
                ['Anticorrosion', '/catalogue?categorie=peinture&sous=anticorrosion'],
                ['Traitement de Surface', '/catalogue?categorie=peinture&sous=traitement-surface'],
                ['Colorants & Chimie', '/catalogue?categorie=peinture&sous=chimie'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plasturgie */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Plasturgie</h4>
            <ul className="space-y-2">
              {[
                ['Tubes PVC', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                ['Tubes PE', '/catalogue?categorie=plasturgie&sous=gestion-eau'],
                ['Cuves de Stockage', '/catalogue?categorie=plasturgie&sous=stockage-eau'],
                ['Solutions Eau Potable', '/catalogue?categorie=plasturgie'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-bold text-white mb-4 mt-6 text-sm uppercase tracking-wider">Entreprise</h4>
            <ul className="space-y-2">
              {[
                ['À propos', '/a-propos'],
                ['Sippec Académie', '/a-propos#academie'],
                ['Carrières', '/a-propos#carrieres'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-sippec-orange mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">Abidjan, Côte d'Ivoire</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-sippec-orange mt-0.5 shrink-0" />
                <a href="tel:+22527217547" className="text-gray-400 hover:text-white text-sm transition-colors">
                  +225 27 21 75 47 00
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-sippec-orange mt-0.5 shrink-0" />
                <a href="mailto:contact@sippec.com" className="text-gray-400 hover:text-white text-sm transition-colors">
                  contact@sippec.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SIPPEC. Tous droits réservés.
          </p>
          <p className="text-gray-600 text-xs">
            Société Industrielle de Produits Plastiques et Chimiques — Abidjan, CI
          </p>
        </div>
      </div>
    </footer>
  )
}
