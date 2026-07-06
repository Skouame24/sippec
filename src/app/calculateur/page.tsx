import CalculateurPage from './CalculateurClient'

export const metadata = {
  title: "Calculateur de Peinture — Estimez vos Besoins",
  description: "Calculez facilement la quantité de peinture SIPPEC dont vous avez besoin pour votre projet. Outil gratuit et précis.",
  openGraph: { url: "https://sippec.vercel.app/calculateur" }
}

export default function Page() {
  return <CalculateurPage />
}
