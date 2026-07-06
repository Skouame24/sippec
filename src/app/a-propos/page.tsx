import AProposPage from './AProposClient'

export const metadata = {
  title: "À Propos — Notre histoire",
  description: "Depuis plus de 15 ans, SIPPEC fabrique et commercialise tubes PVC/PE et peintures en Côte d'Ivoire. ISO 9001:2015, certifiée CODINORM.",
  openGraph: { url: "https://sippec.vercel.app/a-propos" }
}

export default function Page() {
  return <AProposPage />
}
