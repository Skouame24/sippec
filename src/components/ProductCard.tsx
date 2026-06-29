import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'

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
  const categoryColor = produit.categorie === 'peinture'
    ? 'from-blue-500 to-blue-700'
    : 'from-orange-500 to-orange-700'

  const categoryBg = produit.categorie === 'peinture'
    ? 'bg-blue-50 text-sippec-blue border-blue-100'
    : 'bg-orange-50 text-sippec-orange border-orange-100'

  return (
    <div className={`group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1 ${variant === 'featured' ? 'ring-2 ring-sippec-blue ring-offset-2' : ''}`}>
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={produit.image}
          alt={produit.nom}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            target.parentElement!.classList.add(`bg-gradient-to-br`, ...categoryColor.split(' '))
          }}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        {produit.badge && (
          <div className="absolute top-3 left-3">
            <span className="bg-sippec-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              {produit.badge}
            </span>
          </div>
        )}

        {/* Category tag */}
        <div className="absolute top-3 right-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border bg-white/90 backdrop-blur-sm ${categoryBg}`}>
            {produit.categorie === 'peinture' ? '🎨 Peinture' : '🔧 Plasturgie'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-1">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{produit.type}</p>
          <h3 className="text-lg font-black text-gray-900 mt-0.5 group-hover:text-sippec-blue transition-colors">
            {produit.nom}
          </h3>
        </div>

        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {produit.description}
        </p>

        {/* Applications */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {produit.applications.slice(0, 3).map((app) => (
            <span key={app} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
              {app}
            </span>
          ))}
          {produit.applications.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-400 px-2.5 py-1 rounded-full">
              +{produit.applications.length - 3}
            </span>
          )}
        </div>

        {/* Conditionnements */}
        <div className="flex flex-wrap gap-1 mb-5">
          {produit.conditionnements.slice(0, 4).map((cond) => (
            <span key={cond} className={`text-xs font-medium px-2 py-0.5 rounded-md border ${categoryBg}`}>
              {cond}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={`/catalogue/${produit.slug}`}
          className="flex items-center justify-between w-full bg-gray-50 hover:bg-sippec-blue text-gray-700 hover:text-white px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 group/btn"
        >
          <span>Voir le produit</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
