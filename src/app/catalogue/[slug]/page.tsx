import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, Package, Download, Phone } from 'lucide-react'
import produits from '@/data/produits.json'
import SafeImage from '@/components/SafeImage'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return produits.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const produit = produits.find((p) => p.slug === slug)
  if (!produit) return {}
  return {
    title: `${produit.nom} — SIPPEC`,
    description: produit.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const produit = produits.find((p) => p.slug === slug) as any
  if (!produit) notFound()

  const related = produits
    .filter((p) => p.categorie === produit.categorie && p.slug !== slug)
    .slice(0, 3)

  const categoryColor = produit.categorie === 'peinture'
    ? 'from-blue-600 to-blue-800'
    : 'from-orange-500 to-orange-700'

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-sippec-blue transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/catalogue" className="hover:text-sippec-blue transition-colors">Catalogue</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{produit.nom}</span>
          </div>
        </div>
      </div>

      {/* Product detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="relative">
            <div className={`relative h-80 lg:h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br ${categoryColor}`}>
              <SafeImage
                src={produit.image}
                alt={produit.nom}
                className="w-full h-full object-cover"
              />
              {produit.badge && (
                <div className="absolute top-4 left-4 bg-sippec-orange text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                  {produit.badge}
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="mb-2">
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                produit.categorie === 'peinture'
                  ? 'bg-blue-100 text-sippec-blue'
                  : 'bg-orange-100 text-sippec-orange'
              }`}>
                {produit.type}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mt-3 mb-4">
              {produit.nom}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {produit.description}
            </p>

            {/* Caractéristiques */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4">Caractéristiques</h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(produit.caracteristiques).map(([key, val]) => (
                  <div key={key} className="bg-white rounded-xl p-3 border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1 capitalize">
                      {key.replace(/_/g, ' ')}
                    </p>
                    <p className="font-semibold text-gray-900">{val as string}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Conditionnements */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-3">Conditionnements disponibles</h3>
              <div className="flex flex-wrap gap-2">
                {produit.conditionnements.map((c: string) => (
                  <span key={c} className={`px-4 py-2 rounded-xl text-sm font-semibold border ${
                    produit.categorie === 'peinture'
                      ? 'bg-blue-50 text-sippec-blue border-blue-200'
                      : 'bg-orange-50 text-sippec-orange border-orange-200'
                  }`}>
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact"
                className="flex-1 flex items-center justify-center gap-2 bg-sippec-blue hover:bg-blue-700 text-white px-6 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105"
              >
                <Phone className="w-5 h-5" /> Demander un devis
              </Link>
              <Link href="/catalogue"
                className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-4 rounded-2xl font-bold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Retour
              </Link>
            </div>
          </div>
        </div>

        {/* Applications */}
        <div className="bg-white rounded-3xl p-8 mb-8 border border-gray-100">
          <h2 className="text-2xl font-black text-gray-900 mb-6">Applications</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {produit.applications.map((app: string) => (
              <div key={app} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                <span className="text-gray-700 font-medium">{app}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Couleurs */}
        {produit.couleurs && (
          <div className="bg-white rounded-3xl p-8 mb-12 border border-gray-100">
            <h2 className="text-2xl font-black text-gray-900 mb-6">Teintes & Couleurs disponibles</h2>
            <div className="flex flex-wrap gap-2">
              {produit.couleurs.map((c: string) => (
                <span key={c} className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium text-gray-700">
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-6">Produits similaires</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {related.map((p: any) => (
                <Link key={p.id} href={`/catalogue/${p.slug}`}
                  className="group bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br ${categoryColor}`}>
                      <SafeImage src={p.image} alt={p.nom} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">{p.type}</p>
                      <h3 className="font-bold text-gray-900 group-hover:text-sippec-blue transition-colors">{p.nom}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
