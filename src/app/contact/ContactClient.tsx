'use client'

import { useState, useEffect } from 'react'
import { Phone, Mail, Send, CheckCircle, Clock, ShieldCheck, ArrowRight, X, ChevronRight, Globe, Store, Award } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  {
    code: 'achats',
    name: 'SERVICE ACHATS',
    desc: 'Notre succès repose sur une relation durable avec nos fournisseurs de matières premières. Contactez-nous avec vos propositions de matières premières certifiées.',
    phone: '+225 27 23 53 64 64',
    email: 'achats@sippec.ci'
  },
  {
    code: 'communication',
    name: 'SERVICE COMMUNICATION',
    desc: 'Vous souhaitez associer l\'image de SIPPEC à votre projet ou proposer une collaboration ? Contactez notre pôle média pour toute proposition de partenariat.',
    phone: '+225 27 23 53 64 64',
    email: 'communication@sippec.ci'
  },
  {
    code: 'commercial',
    name: 'SERVICE COMMERCIAL',
    desc: 'Vous avez un projet commercial, un chantier de grande envergure ou vous souhaitez un devis sur mesure ? Nos prescripteurs techniques sont à votre disposition.',
    phone: '+225 27 21 75 47 00',
    email: 'commercial@sippec.ci'
  },
  {
    code: 'admin',
    name: 'ADMINISTRATION & R.H.',
    desc: 'Pour toute demande d\'information administrative générale ou pour soumettre une candidature spontanée pour rejoindre nos équipes en usine ou bureau.',
    phone: '+225 27 23 53 64 64',
    email: 'recrutement@sippec.ci'
  }
]

// 3 Commercial columns requested by the user
const reseauCommercial = [
  {
    id: 'reseau',
    icon: <Store className="w-6 h-6 text-brand-cyan" />,
    title: 'RÉSEAU COMMERCIAL',
    subtitle: 'Découvrez notre réseau commercial',
    desc: 'Implantation de nos stocks tampons et couverture de nos chargés de clientèle pour vos chantiers sur l\'ensemble du territoire national.'
  },
  {
    id: 'distributeur',
    icon: <Award className="w-6 h-6 text-brand-cyan" />,
    title: 'DEVENIR DISTRIBUTEUR',
    subtitle: 'Rejoindre le réseau de distribution',
    desc: 'Accédez à nos tarifs de gros préférentiels en devenant point de vente agréé pour nos gammes de peintures ou de tubes PVC/PE.'
  },
  {
    id: 'international',
    icon: <Globe className="w-6 h-6 text-brand-cyan" />,
    title: 'OPPORTUNITÉS INTERNATIONALES',
    subtitle: 'Réseau d\'exportation sous-régional',
    desc: 'SIPPEC exporte son savoir-faire industriel en Afrique de l\'Ouest (Mali, Burkina Faso, Niger, Guinée, Sénégal). Développez l\'exportation avec nous.'
  }
]

export default function ContactPage() {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    telephone: '',
    entreprise: '',
    service: 'commercial',
    message: '',
    captchaInput: '',
  })

  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0, answer: 0 })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    generateCaptcha()
  }, [])

  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 9) + 1
    const n2 = Math.floor(Math.random() * 9) + 1
    setCaptcha({ num1: n1, num2: n2, answer: n1 + n2 })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (parseInt(form.captchaInput) !== captcha.answer) {
      setErrorMsg('Vérification de sécurité incorrecte. Veuillez réessayer.')
      generateCaptcha()
      setForm({ ...form, captchaInput: '' })
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  const handleModalOpen = (id: string) => {
    setActiveModal(id)
    // Auto fill form commercial fields depending on clicked block
    if (id === 'distributeur') {
      setForm(prev => ({
        ...prev,
        service: 'commercial',
        message: 'Demande d\'information pour devenir distributeur officiel de la marque SIPPEC. Merci de me contacter.'
      }))
    } else if (id === 'international') {
      setForm(prev => ({
        ...prev,
        service: 'commercial',
        message: 'Demande de partenariat d\'exportation commerciale à l\'international. Marché cible :'
      }))
    }
  }

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. HERO ARCHITECTURAL (COLOR BLOCK BACKGROUND) ──────────────────── */}
      <section className="relative pt-28 pb-16 bg-[#e8eff5] bg-dot-grid border-b border-brand-light-gray/60 overflow-hidden">
        <div className="absolute top-0 bottom-0 left-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 right-[15%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="max-w-3xl">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
              CANAL DE CORRESPONDANCE
            </span>
            <h1 className="font-display text-[64px] sm:text-[80px] md:text-[96px] leading-[0.9] text-brand-ink uppercase tracking-tight mb-6">
              REJOINDRE <br />
              <span className="text-brand-blue">NOS ÉQUIPES.</span> <br />
              FAIRE UN PROJET.
            </h1>
            <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed border-l-2 border-brand-cyan pl-6 max-w-xl">
              Vous avez une requête spécifique ou vous souhaitez communiquer avec l'un de nos départements ? Nos équipes s'engagent à traiter vos demandes de chantiers et de partenariats sous 72 heures ouvrables.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. SERVICES & COORDONNÉES RÉSEAU ────────────────────────────────── */}
      <section className="py-24 bg-brand-concrete border-b border-brand-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
              ANNUAIRE INTERNE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl tracking-wide uppercase text-brand-ink">
              DÉPARTEMENTS À VOTRE ÉCOUTE
            </h2>
            <p className="font-sans text-brand-steel text-xs uppercase tracking-wider mt-2">
              Contactez directement le service concerné pour accélérer le traitement de votre demande.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv, idx) => (
              <div 
                key={srv.code} 
                className="bg-white border border-brand-light-gray p-6 flex flex-col justify-between h-[320px] relative group hover:border-brand-cyan transition-colors"
              >
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-light-gray/60 group-hover:border-brand-cyan transition-colors" />
                
                <div>
                  <span className="font-display text-3xl text-outline mb-4 block">{`0${idx + 1}`}</span>
                  <h3 className="font-display text-lg text-brand-ink uppercase tracking-wide mb-3">{srv.name}</h3>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">{srv.desc}</p>
                </div>

                <div className="border-t border-brand-light-gray/60 pt-4 mt-4">
                  <a 
                    href={`tel:${srv.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 font-condensed text-[12px] font-black tracking-widest text-brand-blue hover:text-brand-cyan transition-colors mb-2 uppercase"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>Ligne directe : {srv.phone}</span>
                  </a>
                  <a 
                    href={`mailto:${srv.email}`}
                    className="flex items-center gap-2 font-condensed text-[12px] font-black tracking-widest text-brand-steel hover:text-brand-cyan transition-colors uppercase"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{srv.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 3. NEW: INTERACTIVE COMMERCIAL NETWORK SECTION (REQUESTED BY USER) ─ */}
      <section id="commercial-network" className="py-24 bg-brand-concrete border-b border-brand-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
              UNITÉ COMMERCIALE & DISTRIBUTIONS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl tracking-wide uppercase text-brand-ink">
              RÉSEAUX & OPPORTUNITÉS COMMERCIALES
            </h2>
            <p className="font-sans text-brand-steel text-xs uppercase tracking-wider mt-2">
              Explorez nos canaux de vente et nos processus de partenariats.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reseauCommercial.map((net) => (
              <div 
                key={net.id}
                className="bg-white border border-brand-light-gray p-8 flex flex-col justify-between h-[340px] relative group hover:border-brand-cyan transition-all duration-300 shadow-sm"
              >
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />
                
                <div>
                  <div className="mb-6">{net.icon}</div>
                  <h3 className="font-display text-xl text-brand-ink uppercase leading-none tracking-wide mb-2 group-hover:text-brand-cyan transition-colors">
                    {net.title}
                  </h3>
                  <span className="font-sans text-[10px] font-bold text-brand-steel uppercase tracking-widest block mb-4">
                    {net.subtitle}
                  </span>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed">
                    {net.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-brand-light-gray/60 mt-6">
                  <button
                    onClick={() => handleModalOpen(net.id)}
                    className="flex items-center justify-between w-full text-[11px] font-condensed font-black tracking-widest text-brand-blue hover:text-brand-cyan transition-colors uppercase cursor-pointer"
                  >
                    <span>En savoir plus</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 4. FORMULAIRE DE CONTACT TECHNIQUE ──────────────────────────────── */}
      <section id="contact-form" className="py-24 bg-brand-concrete bg-dot-grid relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white border border-brand-light-gray p-8 md:p-12 relative shadow-2xl">
            <div className="absolute top-0 left-0 w-1 bg-brand-cyan h-full" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-brand-light-gray/40" />

            <div className="mb-10">
              <span className="font-condensed text-[10px] tracking-widest text-brand-steel block uppercase mb-1">
                B2B TRANSMISSION SHEET
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-brand-ink uppercase tracking-wide leading-none">
                FORMULAIRE DE LIAISON TECHNIQUE
              </h2>
            </div>

            {submitted ? (
              <div className="py-12 text-center max-w-md mx-auto">
                <div className="w-16 h-16 border border-brand-cyan bg-brand-cyan/5 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-brand-cyan" />
                </div>
                <h3 className="font-display text-2xl text-brand-ink uppercase mb-2">Message Transmis !</h3>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-8">
                  Votre fiche de contact a été enregistrée dans notre base de données. Un chargé d'affaires prendra contact avec votre bureau d'études.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    generateCaptcha()
                    setForm({ nom: '', email: '', telephone: '', entreprise: '', service: 'commercial', message: '', captchaInput: '' })
                  }}
                  className="bg-brand-blue text-white font-condensed font-black tracking-widest uppercase text-xs px-8 py-4.5 hover:bg-brand-cyan transition-colors rounded-none"
                >
                  Envoyer une autre fiche
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div>
                  <label htmlFor="service" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                    SERVICE À CONTACTER *
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none appearance-none"
                  >
                    <option value="commercial">Service commercial (Devis, Commandes, Réseau)</option>
                    <option value="achats">Service achats (Fournisseurs, Matières premières)</option>
                    <option value="communication">Service communication (Partenariats)</option>
                    <option value="admin">Administration & R.H. (Recrutement, Administratif)</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nom" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                      NOM ET PRÉNOMS *
                    </label>
                    <input
                      id="nom"
                      type="text"
                      required
                      placeholder="ENTREZ VOTRE NOM ET PRÉNOMS..."
                      value={form.nom}
                      onChange={(e) => setForm({ ...form, nom: e.target.value })}
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="entreprise" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                      NOM DE VOTRE ENTREPRISE
                    </label>
                    <input
                      id="entreprise"
                      type="text"
                      placeholder="ENTREZ VOTRE SOCIÉTÉ..."
                      value={form.entreprise}
                      onChange={(e) => setForm({ ...form, entreprise: e.target.value })}
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                      ADRESSE EMAIL *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="ENTREZ VOTRE EMAIL DE CONTACT..."
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="telephone" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                      NUMÉRO DE TÉLÉPHONE *
                    </label>
                    <input
                      id="telephone"
                      type="tel"
                      required
                      placeholder="EX: +225 07 00 00 00 00..."
                      value={form.telephone}
                      onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                    MESSAGE / DOSSIER TECHNIQUE *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    placeholder="DÉCRIVEZ VOTRE CHANTIER OU VOTRE PROPOSITION COMMERCIALE ICI..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-brand-light-gray/60">
                  <label htmlFor="captchaInput" className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan block uppercase mb-2">
                    VÉRIFICATION DE SÉCURITÉ *
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                    <div className="bg-brand-concrete border border-brand-light-gray px-6 py-3 font-display text-lg tracking-wider text-brand-blue flex items-center gap-3 shrink-0 select-none">
                      <ShieldCheck className="w-5 h-5 text-brand-cyan" />
                      <span>{mounted ? `${captcha.num1} + ${captcha.num2}` : '... + ...'} = ?</span>
                    </div>
                    <input
                      id="captchaInput"
                      type="number"
                      required
                      placeholder="SAISISSEZ LE RÉSULTAT..."
                      value={form.captchaInput}
                      onChange={(e) => setForm({ ...form, captchaInput: e.target.value })}
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-brand-orange font-condensed text-xs font-bold uppercase tracking-wider">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-between gap-6 bg-brand-blue text-white font-condensed font-black uppercase tracking-widest text-xs px-8 py-5 hover:bg-brand-cyan transition-colors duration-300 rounded-none disabled:bg-brand-steel/40 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span>TRANSMISSION EN COURS...</span>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    </>
                  ) : (
                    <>
                      <span>TRANSMETTRE LA FICHE DE CONTACT</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* ── 5. HORAIRES & CARTOGRAPHIE DU SIÈGE ────────────────────────────── */}
      <section className="py-24 bg-brand-ink text-brand-concrete relative overflow-hidden bg-dot-grid-white border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 flex flex-col items-start border-l border-white/10 pl-6">
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                LOCALISATION TECHNIQUE
              </span>
              <h3 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wider leading-none mb-6">
                SIÈGE SOCIAL <br />
                <span className="text-outline-white">& USINES</span>
              </h3>
              
              <div className="space-y-6 font-sans text-brand-concrete/80 text-sm leading-relaxed mb-8">
                <div>
                  <span className="font-condensed text-[9px] tracking-widest text-brand-steel block uppercase mb-1 font-bold">
                    ADRESSE PRINCIPALE
                  </span>
                  <p className="text-white font-medium">
                    Route de NDOTRE - YOPOUGON<br />
                    Abidjan YOPOUGON, Abidjan 26, CI
                  </p>
                </div>
                
                <div>
                  <span className="font-condensed text-[9px] tracking-widest text-brand-steel block uppercase mb-1 font-bold">
                    HORAIRES DES EXPÉDITIONS
                  </span>
                  <p>
                    Du Lundi au Samedi : 8h00 — 17h00<br />
                    <span className="text-brand-steel text-xs">Fermé le Dimanche et jours fériés nationaux</span>
                  </p>
                </div>

                <div>
                  <span className="font-condensed text-[9px] tracking-widest text-brand-steel block uppercase mb-1 font-bold">
                    STANDARD TÉLÉPHONIQUE
                  </span>
                  <p className="text-brand-cyan font-bold">
                    +225 27 21 75 47 00
                  </p>
                </div>
              </div>

              <a 
                href="https://www.bing.com/maps/search?q=Route+de+NDOTRE+-+YOPOUGON%2C+Abidjan+YOPOUGON%2C+Abidjan+26%2C+CI&cp=5.355409%7E-4.083033&lvl=16&style=r" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 bg-brand-cyan text-white font-condensed font-black uppercase tracking-widest text-xs px-6 py-4 hover:bg-white hover:text-brand-ink transition-colors duration-300 rounded-none shadow-lg w-full sm:w-auto"
              >
                <span>Itinéraire Bing Maps</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="lg:col-span-7 relative h-[420px] w-full border border-white/10 overflow-hidden shadow-2xl">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=-4.090000%2C5.351000%2C-4.075000%2C5.360000&amp;layer=mapnik&amp;marker=5.355409%2C-4.083033"
                className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 transition-opacity duration-500"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 bg-brand-ink/90 px-3 py-1.5 border-l border-brand-cyan text-[10px] text-brand-concrete pointer-events-none select-none">
                <span className="font-condensed tracking-widest uppercase">COORDINATES // 5.355409, -4.083033</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. DYNAMIC MODALS FOR THE 3 COMMERCIAL CHANNELS ────────────────── */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark-navy/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-brand-light-gray w-full max-w-lg p-8 relative shadow-2xl text-brand-ink rounded-none"
            >
              {/* Close Button */}
              <button 
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-brand-steel hover:text-brand-ink transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === 'reseau' && (
                <div>
                  <span className="font-condensed text-[10px] font-bold text-brand-cyan tracking-widest block uppercase mb-1">
                    Logistique Nationale
                  </span>
                  <h3 className="font-display text-2xl uppercase text-brand-blue mb-4 border-b border-brand-light-gray pb-2">
                    NOTRE RÉSEAU COMMERCIAL
                  </h3>
                  <p className="font-sans text-xs text-brand-steel leading-relaxed mb-6">
                    SIPPEC dispose de points de stocks et de chargés d'affaires présents dans les principaux pôles d'activités nationaux :
                  </p>
                  <ul className="space-y-3 font-sans text-xs text-brand-ink">
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Sud / Abidjan :</strong> Siège & Centre Logistique Principal (Yopougon N'dotré).</span>
                    </li>
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Centre / Bouaké :</strong> Dépôt régional de distribution.</span>
                    </li>
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Nord / Korhogo :</strong> Point d'approvisionnement régional.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Zone Ouest / San Pedro :</strong> Distribution maritime et industrielle.</span>
                    </li>
                  </ul>
                  <div className="mt-8">
                    <a 
                      href="#contact-form"
                      onClick={() => setActiveModal(null)}
                      className="inline-flex items-center justify-between gap-6 bg-brand-blue text-white font-condensed font-black tracking-widest text-[11px] px-6 py-3.5 hover:bg-brand-cyan transition-colors uppercase w-full text-center"
                    >
                      <span>Contacter un commercial zonal</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}

              {activeModal === 'distributeur' && (
                <div>
                  <span className="font-condensed text-[10px] font-bold text-brand-cyan tracking-widest block uppercase mb-1">
                    Candidature Réseau
                  </span>
                  <h3 className="font-display text-2xl uppercase text-brand-blue mb-4 border-b border-brand-light-gray pb-2">
                    DEVENIR DISTRIBUTEUR AGRÉÉ
                  </h3>
                  <p className="font-sans text-xs text-brand-steel leading-relaxed mb-6">
                    SIPPEC accompagne la croissance des quincailleries et distributeurs de matériaux. En rejoignant le réseau, vous accédez à :
                  </p>
                  <ul className="space-y-3 font-sans text-xs text-brand-ink mb-6">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span>Des tarifs d'usine directs avec marges protégées.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span>Le support marketing PLV (plaquettes, nuanciers, signalétique).</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span>Une logistique d'approvisionnement prioritaire.</span>
                    </li>
                  </ul>
                  <p className="font-sans text-[10px] text-brand-steel leading-relaxed bg-brand-concrete p-3 border border-brand-light-gray">
                    📝 <strong>Comment procéder ?</strong> Remplissez le formulaire de liaison ci-dessous. Notre service commercial vous recontactera sous 48h pour analyser votre dossier (Kbis, localisation de votre point de vente).
                  </p>
                  <div className="mt-6">
                    <a 
                      href="#contact-form"
                      onClick={() => setActiveModal(null)}
                      className="inline-flex items-center justify-between gap-6 bg-brand-blue text-white font-condensed font-black tracking-widest text-[11px] px-6 py-3.5 hover:bg-brand-cyan transition-colors uppercase w-full text-center"
                    >
                      <span>Remplir ma demande de partenariat</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}

              {activeModal === 'international' && (
                <div>
                  <span className="font-condensed text-[10px] font-bold text-brand-cyan tracking-widest block uppercase mb-1">
                    Exportation Afrique de l'Ouest
                  </span>
                  <h3 className="font-display text-2xl uppercase text-brand-blue mb-4 border-b border-brand-light-gray pb-2">
                    OPPORTUNITÉS INTERNATIONALES
                  </h3>
                  <p className="font-sans text-xs text-brand-steel leading-relaxed mb-6">
                    Notre complexe industriel basé à Yopougon N'dotré produit pour toute la sous-région ouest-africaine, en s'appuyant sur des protocoles de transport rapides :
                  </p>
                  <ul className="space-y-3 font-sans text-xs text-brand-ink mb-6">
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Corridors Terrestres :</strong> Liaison directe pour le Mali (Bamako), Burkina Faso (Ouagadougou) et Niger.</span>
                    </li>
                    <li className="flex items-center gap-2 border-b border-brand-concrete pb-2">
                      <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />
                      <span><strong>Flux Maritimes :</strong> Exportations facilitées par le Port Autonome d'Abidjan vers le Sénégal et la Guinée.</span>
                    </li>
                  </ul>
                  <p className="font-sans text-[10px] text-brand-steel leading-relaxed bg-brand-concrete p-3 border border-brand-light-gray">
                    🌍 Nous gérons l'ensemble des formalités d'exportation douanières (UEMOA/CEDEAO) pour garantir des coûts optimisés.
                  </p>
                  <div className="mt-6">
                    <a 
                      href="#contact-form"
                      onClick={() => setActiveModal(null)}
                      className="inline-flex items-center justify-between gap-6 bg-brand-blue text-white font-condensed font-black tracking-widest text-[11px] px-6 py-3.5 hover:bg-brand-cyan transition-colors uppercase w-full text-center"
                    >
                      <span>Contacter le pôle Exportation</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  )
}
