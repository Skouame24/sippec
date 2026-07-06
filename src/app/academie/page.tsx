'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle, ChevronRight } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

// Moments gallery content from the live website
const momentsCI = [
  {
    title: "OPÉRATION GOUASSOU",
    date: "MARS 2020",
    image: "https://www.sippec.ci/images/pages/sippec-academie/caravane/89913642_820557821780248_5743752158277271552_o.jpg",
    desc: "Caravane promotionnelle et formation pratique intensive des peintres de Côte d'Ivoire."
  },
  {
    title: "OPÉRATION ISOPLAST",
    date: "2019",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/4.jpg",
    desc: "Perfectionnement aux techniques d'application des revêtements étanches et de protection."
  },
  {
    title: "RÉNOVATION ECOLE MAGIC SYSTEM",
    date: "2018",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/3.jpg",
    desc: "Projet communautaire : mise en peinture complète et rénovation des locaux scolaires."
  },
  {
    title: "LANCEMENT SIPPEC ACADÉMIE",
    date: "2018",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/1.jpg",
    desc: "Inauguration officielle du tout premier centre technique de formation pour artisans du bâtiment."
  },
  {
    title: "DON DE SANG",
    date: "2018",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/5.jpg",
    desc: "Action citoyenne menée par les compagnons peintres et équipes de la SIPPEC Académie."
  }
]

const momentsBF = [
  {
    title: "LANCEMENT SIPPEC ACADÉMIE BF",
    date: "2020",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/Sippec_acadmie_BF_5.jpg",
    desc: "Inauguration officielle du centre de formation technique à Ouagadougou."
  },
  {
    title: "REMISE DE DIPLÔME",
    date: "2019",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/Sippec_acadmie_BF_2.jpg",
    desc: "Cérémonie de remise des certificats d'applicateurs agréés aux premiers lauréats."
  },
  {
    title: "OPÉRATION SANITAIRE OUAGADOUGOU",
    date: "2019",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/ee9ec9ce-f39d-47d1-bc3c-7017169ac3ae.jpg",
    desc: "Rénovation et salubrité des infrastructures dans la capitale burkinabée."
  },
  {
    title: "OPÉRATION SANITAIRE",
    date: "2019",
    image: "https://www.sippec.ci/images/pages/sippec-academie/moments/da53fb0c-efa8-4736-89ac-3855b097f4ed.jpg",
    desc: "Actions de solidarité et d'accompagnement des compagnons peintres du Burkina Faso."
  }
]

export default function AcademiePage() {
  const [galleryTab, setGalleryTab] = useState<'ci' | 'bf'>('ci')
  const [formSubmitted, setFormSubmitted] = useState(false)

  const activeMoments = galleryTab === 'ci' ? momentsCI : momentsBF

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  return (
    <main className="bg-white min-h-screen text-brand-ink">
      
      {/* ── 1. HERO BANNER COVER ─────────────────────────────────────────── */}
      <section className="relative h-[45vh] min-h-[350px] bg-brand-dark-navy overflow-hidden pt-16">
        <img 
          src="https://www.sippec.ci/images/covers/cover-sippec-academie.jpg" 
          alt="SIPPEC Académie" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        
        {/* Title Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-2">
            SERVICES PROFESSIONNELS
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-white uppercase leading-none">
            SIPPEC ACADÉMIE
          </h1>
          <p className="font-sans text-white/80 text-xs sm:text-sm mt-3 max-w-xl">
            Optimisez vos compétences techniques et structurez votre activité grâce au premier centre de formation de peintres en Afrique de l'Ouest.
          </p>
        </div>
      </section>

      {/* ── 2. THE 4 PILLARS ─────────────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-brand-blue to-brand-cyan text-white py-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-white/15">
            {[
              "Cours théoriques",
              "Avancées techniques",
              "Connaissance Produit",
              "Standards Internationaux"
            ].map((title, i) => (
              <div key={i} className="px-2">
                <span className="font-display text-base sm:text-lg block tracking-wide uppercase leading-tight">
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. ANTENNE CÔTE D'IVOIRE ─────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Text details */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-1">
                  PREMIER CENTRE DE FORMATION
                </span>
                <h2 className="font-display text-4xl uppercase text-brand-ink leading-tight">
                  1ER CENTRE DE FORMATION EN CÔTE D'IVOIRE
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-4">
                  La Sippec Academie est le premier centre de formation de peintres en Côte d'Ivoire et en Afrique de l'Ouest. L'académie continue de recevoir plus de 20 nouveaux peintres par jour depuis le 1er Août 2018.
                </p>
                <p className="font-sans text-brand-steel text-sm leading-relaxed">
                  Les avancées techniques, les méthodes de pose, et les compétences organisationnelles font l'objet des formations dispensées aux peintres qui rejoignent notre communauté.
                </p>
              </ScrollReveal>
            </div>

            {/* Video showcase */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={0.15} yOffset={30}>
                <div className="relative aspect-video bg-black shadow-lg border border-brand-light-gray">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                    src="https://www.sippec.ci/images/videos/lancement-sippec-academie.mp4"
                  />
                  <div className="absolute top-4 left-4 bg-brand-ink/80 text-white font-mono text-[8px] uppercase tracking-widest px-2.5 py-1">
                    CI Lancement Live
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ── 4. PHONES CTA ────────────────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-r from-brand-blue to-[#0b1523] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 text-left">
              <div>
                <span className="font-condensed text-[10px] font-bold text-brand-cyan tracking-widest block uppercase mb-1">
                  INSCRIPTION IMMÉDIATE
                </span>
                <h3 className="font-display text-2xl sm:text-3xl uppercase">
                  INSCRIVEZ-VOUS GRATUITEMENT EN APPELANT LE :
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-4 shrink-0">
                <a 
                  href="tel:+22587102020" 
                  className="inline-flex items-center gap-3 bg-brand-orange hover:bg-white hover:text-brand-ink text-white font-condensed font-black uppercase tracking-widest text-xs px-6 py-4 transition-colors"
                >
                  <span>🇨🇮 Côte d'Ivoire : +225 87 10 20 20</span>
                </a>
                <a 
                  href="tel:+22655026363" 
                  className="inline-flex items-center gap-3 bg-brand-cyan hover:bg-white hover:text-brand-ink text-white font-condensed font-black uppercase tracking-widest text-xs px-6 py-4 transition-colors"
                >
                  <span>🇧🇫 Burkina Faso : +226 55 02 63 63</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 5. ANTENNE BURKINA FASO ───────────────────────────────────────── */}
      <section className="py-24 bg-brand-concrete border-t border-b border-brand-light-gray/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Video showcase */}
            <div className="lg:col-span-7 lg:order-2">
              <ScrollReveal delay={0.15} yOffset={30}>
                <div className="relative aspect-video bg-black shadow-lg border border-brand-light-gray">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                    src="https://www.sippec.ci/images/videos/sippec-academy-burkina.mp4"
                  />
                  <div className="absolute top-4 left-4 bg-brand-ink/80 text-white font-mono text-[8px] uppercase tracking-widest px-2.5 py-1">
                    BF Ouverture Live
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Text details */}
            <div className="lg:col-span-5 lg:order-1 space-y-6 text-left">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-1">
                  EXTENSION DU CENTRE TECHNIQUE
                </span>
                <h2 className="font-display text-4xl uppercase text-brand-ink leading-tight">
                  L'AVENTURE CONTINUE AU BURKINA FASO !
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-4">
                  Le centre technique SIPPEC Burkina Faso ouvre ses portes à Ouagadougou, le 6 Janvier 2020, pour accompagner la communauté de peintres présente au Burkina Faso.
                </p>
                <p className="font-sans text-brand-steel text-sm leading-relaxed">
                  La famille SIPPEC Académie s'agrandit et traverse les frontières pour soutenir les professionnels du bâtiment locaux dans leur montée en compétences.
                </p>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. BURKINABÉS TESTIMONY ───────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <ScrollReveal>
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-2">
              TÉMOIGNAGES PROFESSIONNELS
            </span>
            <h2 className="font-display text-4xl uppercase text-brand-ink mb-12">
              CE QUE PENSENT LES BURKINABÉS
            </h2>
          </ScrollReveal>

          {/* YouTube Video IFrame Embed */}
          <ScrollReveal delay={0.15} yOffset={30}>
            <div className="relative aspect-video bg-brand-dark-navy shadow-2xl border border-brand-light-gray overflow-hidden">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/woJq9hbwrP0?rel=0&showinfo=0"
                title="Avis peintres Burkina Faso"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 7. LES MOMENTS FORTS ─────────────────────────────────────────── */}
      <section className="py-24 bg-brand-concrete border-t border-b border-brand-light-gray/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <ScrollReveal>
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-2">
              REVUE EN IMAGES
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase text-brand-ink mb-8">
              LES MOMENTS FORTS DE LA SIPPEC ACADÉMIE
            </h2>
          </ScrollReveal>

          {/* Tabs Selector */}
          <ScrollReveal delay={0.1}>
            <div className="inline-flex bg-white border border-brand-light-gray/80 p-1 mb-12">
              <button
                onClick={() => setGalleryTab('ci')}
                className={`font-condensed text-xs uppercase font-black tracking-widest px-8 py-3 cursor-pointer transition-colors ${
                  galleryTab === 'ci' ? 'bg-brand-orange text-white' : 'text-brand-steel hover:text-brand-ink'
                }`}
              >
                Côte d'Ivoire
              </button>
              <button
                onClick={() => setGalleryTab('bf')}
                className={`font-condensed text-xs uppercase font-black tracking-widest px-8 py-3 cursor-pointer transition-colors ${
                  galleryTab === 'bf' ? 'bg-brand-orange text-white' : 'text-brand-steel hover:text-brand-ink'
                }`}
              >
                Burkina Faso
              </button>
            </div>
          </ScrollReveal>

          {/* Grid Collage */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {activeMoments.map((moment, idx) => (
                <ScrollReveal key={moment.title} delay={idx * 0.08} className="h-full">
                  <div 
                    className="bg-white border border-brand-light-gray flex flex-col h-[350px] shadow-sm hover:border-brand-orange transition-colors duration-300 group"
                  >
                    <div className="relative h-48 bg-brand-concrete overflow-hidden shrink-0">
                      <img 
                        src={moment.image} 
                        alt={moment.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between text-left">
                      <div>
                        <div className="flex justify-between items-baseline mb-2">
                          <h4 className="font-display text-md text-brand-ink uppercase leading-tight">{moment.title}</h4>
                          <span className="font-condensed text-[9px] font-black text-brand-orange whitespace-nowrap">{moment.date}</span>
                        </div>
                        <p className="font-sans text-brand-steel text-xs leading-relaxed line-clamp-3">{moment.desc}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ── 8. REGISTRATION FORM ────────────────────────────────────────── */}
      <section id="inscription" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Form Introduction & Perks */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <ScrollReveal>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-1">
                  REJOIGNEZ LE RÉSEAU
                </span>
                <h2 className="font-display text-4xl uppercase text-brand-ink">
                  INSCRIVEZ-VOUS GRATUITEMENT DÈS AUJOURD'HUI
                </h2>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-4">
                  Inscrivez-vous gratuitement dès aujourd'hui à la SIPPEC Académie et bénéficiez de réductions professionnelles d'usine et de nombreux avantages sur toute la gamme Sippec.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="space-y-4 pt-4 border-t border-brand-light-gray/60">
                  {[
                    "Acquisition des techniques d'application avancées.",
                    "Formation complète animée par des chimistes et applicateurs seniors.",
                    "Remise d'équipements de chantier à la fin du programme.",
                    "Possibilité de recommandation officielle sur nos chantiers partenaires."
                  ].map((perk, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                      <span className="font-sans text-brand-ink text-xs leading-relaxed">{perk}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Interactive Registration Form */}
            <div className="lg:col-span-7 bg-brand-concrete border border-brand-light-gray p-8 sm:p-10 relative">
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-brand-light-gray/60" />
              
              <ScrollReveal delay={0.15}>
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form
                      key="form"
                      onSubmit={handleFormSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4 text-left"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">NOM *</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="EX: KOUAMÉ" 
                            className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange"
                          />
                        </div>
                        <div>
                          <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">PRÉNOM *</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="EX: KOFFI" 
                            className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">TÉLÉPHONE *</label>
                          <input 
                            type="tel" 
                            required 
                            placeholder="EX: +225 07 08 09 10 11" 
                            className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange"
                          />
                        </div>
                        <div>
                          <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">VILLE *</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="EX: ABIDJAN" 
                            className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-condensed text-[10px] font-bold text-brand-steel uppercase tracking-wider mb-1.5">MÉTIER / EXPÉRIENCE *</label>
                        <select 
                          required 
                          className="w-full bg-white border border-brand-light-gray font-sans text-xs px-4 py-3 outline-none focus:border-brand-orange"
                        >
                          <option value="">SÉLECTIONNER...</option>
                          <option value="peintre">Peintre Bâtiment</option>
                          <option value="plombier">Plombier / Poseur de conduits</option>
                          <option value="quincaillier">Revendeur / Quincaillier</option>
                          <option value="autre">Autre professionnel du BTP</option>
                        </select>
                      </div>

                      <div className="pt-4">
                        <button
                          type="submit"
                          className="w-full group flex items-center justify-between gap-6 bg-brand-orange text-white font-condensed font-black uppercase tracking-widest text-xs px-8 py-4.5 hover:bg-brand-blue hover:text-white transition-colors duration-300"
                        >
                          <span>Envoyer ma demande d'inscription</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 text-center space-y-4"
                    >
                      <span className="text-5xl">🎉</span>
                      <h3 className="font-display text-2xl text-brand-ink uppercase">DEMANDE REÇUE !</h3>
                      <p className="font-sans text-brand-steel text-xs max-w-sm mx-auto leading-relaxed">
                        Votre demande d'inscription a bien été transmise à notre service de formation. Un conseiller technique vous contactera par téléphone sous 48 heures pour finaliser votre dossier.
                      </p>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="text-xs font-condensed font-black tracking-widest text-brand-orange hover:text-brand-blue uppercase inline-flex items-center gap-1.5 pt-4 cursor-pointer"
                      >
                        <span>Inscrire un autre artisan</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}
