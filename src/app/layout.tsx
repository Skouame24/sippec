import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import PageTransition from "@/components/PageTransition";
import Preloader from "@/components/Preloader";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SIPPEC — Solutions Peinture & Plasturgie en Côte d'Ivoire",
    template: "%s | SIPPEC"
  },
  description: "SIPPEC, leader en Côte d'Ivoire dans la peinture et la plasturgie depuis plus de 15 ans. Tubes PVC/PE, cuves de stockage, peintures vinyliques et glycérophtaliques. Votre partenaire de confiance à Abidjan.",
  keywords: ["SIPPEC", "peinture Abidjan", "tubes PVC Côte d'Ivoire", "plasturgie", "peinture professionnelle", "tubes PVC", "cuves eau"],
  authors: [{ name: "SIPPEC" }],
  creator: "SIPPEC",
  openGraph: {
    type: "website",
    locale: "fr_CI",
    url: "https://www.sippec.com",
    siteName: "SIPPEC",
    title: "SIPPEC — Solutions Peinture & Plasturgie en Côte d'Ivoire",
    description: "SIPPEC, votre partenaire de confiance depuis plus de 15 ans. Peintures, tubes PVC/PE, cuves de stockage.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SIPPEC — Solutions Peinture & Plasturgie en Côte d'Ivoire",
    description: "SIPPEC, votre partenaire de confiance depuis plus de 15 ans.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${dmSans.variable} ${bebasNeue.variable} ${barlowCondensed.variable} min-h-full flex flex-col antialiased bg-brand-concrete font-sans text-brand-ink`}>
        <Preloader />
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <div className="flex-1">
            <PageTransition>
              {children}
            </PageTransition>
          </div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
