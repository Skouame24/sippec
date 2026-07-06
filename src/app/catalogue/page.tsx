import CataloguePage from './CatalogueClient'

export const metadata = {
  title: "Catalogue Produits — Peintures & Tubes",
  description: "Découvrez la gamme complète SIPPEC : peintures vinyliques, glycéros, tubes PVC/PE/PPR. Solutions de qualité pour le bâtiment en Côte d'Ivoire.",
  openGraph: {
    url: "https://sippec.vercel.app/catalogue",
  }
}

export default function Page() {
  return <CataloguePage />
}
