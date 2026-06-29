import Link from 'next/link'
import { ArrowRight, Star, Shield, Zap, Users } from 'lucide-react'
import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import produits from '@/data/produits.json'

export const metadata = {
  title: 'SIPPEC — Solutions Peinture & Plasturgie en Côte d\'Ivoire',
  description: 'SIPPEC, leader en Côte d\'Ivoire dans la peinture et la plasturgie. Tubes PVC/PE, cuves de stockage, peintures vinyliques et glycérophtaliques. Demandez votre devis gratuit.',
  keywords: 'SIPPEC, peinture Abidjan, tubes PVC Côte d\'Ivoire, plasturgie, peinture professionnelle',
}

const univers = [
  {
    id: 'peinture',
    titre: 'Univers Peinture',
    sous: 'Pour l\'intérieur & l\'extérieur',
    description: 'Peintures vinyliques, glycérophtaliques, enduits, vernis, antirouilles… Une gamme complète pour tous vos projets de construction et décoration.',
    image: 'https://www.sippec.com/images/pages/accueil/sippec-about-peinture.jpg',
    href: '/catalogue?categorie=peinture',
    couleur: 'from-blue-600 to-blue-800',
    accent: 'bg-blue-600',
    icon: '🎨',
    produits: ['Peintures vinyliques', 'Peintures glycéro', 'Enduits', 'Vernis', 'Antirouilles']
  },
  {
    id: 'plasturgie',
    titre: 'Univers Plasturgie',
    sous: 'Gestion & stockage de l\'eau',
    description: 'Tubes PVC et PE pour l\'adduction d\'eau, l\'assainissement et l\'irrigation. Cuves de stockage en polyéthylène pour ménages et industries.',
    image: 'https://www.sippec.com/images/slides/plasturgie.jpg',
    href: '/catalogue?categorie=plasturgie',
    couleur: 'from-orange-500 to-orange-700',
    accent: 'bg-sippec-orange',
    icon: '🔧',
    produits: ['Tubes PVC', 'Tubes PE', 'Cuves 200L-5000L', 'Raccords', 'Accessoires']
  }
]

const valeurs = [
  { icon: <Star className="w-6 h-6" />, titre: 'Qualité Premium', desc: 'Produits fabriqués selon les normes internationales ISO' },
  { icon: <Shield className="w-6 h-6" />, titre: 'Garantie assurée', desc: 'Tous nos produits sont garantis et certifiés' },
  { icon: <Zap className="w-6 h-6" />, titre: 'Innovation continue', desc: 'Nous investissons dans les meilleures formulations' },
  { icon: <Users className="w-6 h-6" />, titre: 'Sippec Académie', desc: 'Formation gratuite pour les professionnels du bâtiment' },
]

export default function HomePage() {
  const produitsVedettes = produits.slice(0, 4)

  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Univers */}
      <section id="univers" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sippec-orange font-semibold text-sm uppercase tracking-wider">Nos univers</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 mb-4">
              Deux expertises,<br className="hidden sm:block" /> un seul partenaire
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto">
              De la peinture à la plasturgie, SIPPEC couvre l'intégralité de vos besoins en matériaux de construction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {univers.map((u) => (
              <div key={u.id} className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={u.image}
                    alt={u.titre}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement
                      el.parentElement!.className = el.parentElement!.className + ` bg-gradient-to-br ${u.couleur}`
                      el.style.display = 'none'
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${u.couleur} opacity-60`} />
                  <div className="absolute top-4 left-4 text-4xl">{u.icon}</div>
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white/70 text-sm font-medium">{u.sous}</p>
                    <h3 className="text-white text-2xl font-black">{u.titre}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">{u.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {u.produits.map((p) => (
                      <span key={p} className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full font-medium">
                        {p}
                      </span>
                    ))}
                  </div>
                  <Link href={u.href}
                    className={`group/btn flex items-center justify-between w-full ${u.accent} hover:opacity-90 text-white px-6 py-4 rounded-2xl font-bold transition-all duration-200`}
                  >
                    <span>Explorer cet univers</span>
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
            <div>
              <span className="text-sippec-orange font-semibold text-sm uppercase tracking-wider">Notre sélection</span>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2">
                Produits vedettes
              </h2>
            </div>
            <Link href="/catalogue"
              className="mt-4 md:mt-0 flex items-center gap-2 text-sippec-blue font-semibold hover:gap-3 transition-all"
            >
              Voir tout le catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {produitsVedettes.map((produit) => (
              <ProductCard key={produit.id} produit={produit as any} />
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi SIPPEC */}
      <section className="py-24 bg-gradient-to-br from-gray-950 via-[#001A4D] to-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sippec-orange font-semibold text-sm uppercase tracking-wider">Pourquoi SIPPEC ?</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-6">
                Plus de 15 ans au service des professionnels
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-10">
                Depuis plus de 15 ans, nous cultivons l'ambition d'être votre partenaire de choix dans tous vos projets dans le secteur de la construction depuis la fondation à la finition.
              </p>
              <Link href="/a-propos"
                className="inline-flex items-center gap-3 bg-sippec-orange hover:bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-200 hover:scale-105"
              >
                En savoir plus <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {valeurs.map((v, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <div className="text-sippec-orange mb-3">{v.icon}</div>
                  <h3 className="font-bold text-white mb-2">{v.titre}</h3>
                  <p className="text-gray-400 text-sm">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calculateur CTA */}
      <section className="py-20 bg-gradient-to-r from-sippec-orange to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            🧮 Calculez votre besoin en peinture
          </h2>
          <p className="text-orange-100 text-xl mb-8 max-w-2xl mx-auto">
            Utilisez notre calculateur gratuit pour estimer la quantité de peinture nécessaire pour votre projet.
          </p>
          <Link href="/calculateur"
            className="inline-flex items-center gap-3 bg-white text-sippec-orange hover:bg-orange-50 px-10 py-5 rounded-2xl font-black text-xl transition-all duration-200 hover:scale-105 shadow-xl"
          >
            Calculer maintenant <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>
    </main>
  )
}
