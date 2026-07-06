'use client'

import { useState, useRef, useEffect } from 'react'
import { ArrowRight, Play, Pause, Volume2, VolumeX, Briefcase, GraduationCap, Users, ShieldAlert, Award, FileText, Send, CheckCircle, X, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const profils = [
  {
    id: 'controleur-qualite',
    title: 'Contrôleur qualité',
    desc: 'Le Contrôleur Qualité définit et met en œuvre les procédures de contrôle des matières premières et des produits finis en sortie d\'extrusion ou de malaxage.',
    missions: [
      'Vérifier la conformité des matières premières reçues.',
      'Effectuer des prélèvements et des tests physiques sur les tubes PVC/PE.',
      'Rédiger les rapports de conformité et de non-conformité.',
      'Participer à l\'amélioration des processus qualité de l\'usine.'
    ]
  },
  {
    id: 'chimiste',
    title: 'Chimiste',
    desc: 'Le technicien chimiste a pour mission de définir, réaliser les formulations de peintures, vernis et enduits, et d\'assurer leur conformité aux normes NI.',
    missions: [
      'Formuler de nouvelles teintes de peintures et vernis.',
      'Contrôler la viscosité, la densité et le pouvoir couvrant.',
      'Assurer la veille technologique sur les composants chimiques.',
      'Respecter et faire respecter les consignes de sécurité chimique.'
    ]
  },
  {
    id: 'agent-maintenance',
    title: 'Agent de Maintenance',
    desc: 'Contrôler, réparer, entretenir. Dans une usine, l’Agent de maintenance assure la disponibilité maximale de l\'outil industriel.',
    missions: [
      'Réaliser la maintenance préventive et curative des machines.',
      'Diagnostiquer les pannes électriques, mécaniques ou hydrauliques.',
      'Remplacer les pièces d\'usure et régler les paramètres machines.',
      'Participer à l\'installation de nouveaux équipements industriels.'
    ]
  },
  {
    id: 'assistant-administratif',
    title: 'Assistant Administratif',
    desc: 'L’Assistant Administratif collabore étroitement avec un directeur ou un responsable de service pour optimiser la logistique interne.',
    missions: [
      'Gérer le courrier, les appels et le planning de la direction.',
      'Préparer les réunions et rédiger les comptes-rendus.',
      'Assurer le suivi des dossiers administratifs et des factures.',
      'Organiser les déplacements professionnels des équipes.'
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial',
    desc: 'L’attaché commercial fidélise une clientèle active et prospecte de nouveaux comptes chantiers (architectes, promoteurs, BTP).',
    missions: [
      'Développer le portefeuille clients sur la zone géographique.',
      'Négocier les conditions de vente et les contrats de distribution.',
      'Assurer le suivi commercial et la satisfaction des clients.',
      'Remonter les informations terrain et la veille concurrentielle.'
    ]
  },
  {
    id: 'responsable-qhse',
    title: 'Responsable QHSE',
    desc: 'Le responsable QHSE (Qualité, Hygiène, Sécurité, Environnement) a pour mission d\'assurer la conformité réglementaire et la sécurité en usine.',
    missions: [
      'Définir et animer la politique QHSE de l\'entreprise.',
      'Identifier les risques professionnels et environnementaux.',
      'Sensibiliser et former le personnel aux consignes de sécurité.',
      'Réaliser les audits internes et suivre les plans d\'actions.'
    ]
  }
]

export default function CarrieresPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [activeProfile, setActiveProfile] = useState<typeof profils[0] | null>(null)
  const [form, setForm] = useState({
    nom: '',
    email: '',
    telephone: '',
    profil: 'controleur-qualite',
    message: '',
    captchaInput: '',
  })
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0, answer: 0 })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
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

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause()
      else videoRef.current.play().catch(() => {})
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleApplyClick = (profile: typeof profils[0]) => {
    setActiveProfile(null)
    setForm(prev => ({
      ...prev,
      profil: profile.id,
      message: `Candidature spontanée pour le poste de : ${profile.title}. Madame, Monsieur, intéressé(e) par votre activité...`
    }))
    // Scroll to form smoothly
    const formElement = document.getElementById('apply-form')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (parseInt(form.captchaInput) !== captcha.answer) {
      setErrorMsg('Vérification de sécurité incorrecte.')
      generateCaptcha()
      setForm({ ...form, captchaInput: '' })
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. COLOR BLOCK HERO BANNER ─────────────────────────────────────── */}
      <section className="relative pt-36 pb-20 bg-[#e8eff5] border-b border-brand-light-gray/60 overflow-hidden">
        {/* Structural architectural grids */}
        <div className="absolute top-0 bottom-0 left-[10%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 right-[10%] w-[1px] bg-brand-light-gray/40 pointer-events-none hidden md:block" />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.span 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-4"
            >
              CARRIÈRE INDUSTRIELLE
            </motion.span>
            
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] text-brand-ink uppercase tracking-tighter mb-8 overflow-hidden">
              <motion.span 
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                LA CARRIÈRE SIPPEC
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block text-brand-blue font-normal text-outline"
              >
                REJOIGNEZ NOTRE TEAM !
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-brand-steel text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl border-l-[3px] border-brand-cyan pl-8 py-2"
            >
              Nous avons à notre effectif près de 600 employés qui adoptent tous la priorité qualité. Dynamisme, professionnalisme et rigueur sont au rendez-vous pour une meilleure gestion du système de management de la qualité.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ── 2. THE TIMELAPSE INDUSTRIAL VIDEO SECTION ──────────────────────── */}
      <section className="py-24 bg-brand-blue text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-orange uppercase block mb-3">
              IMMERSION DIRECTE // USINE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wider leading-none">
              Bienvenue dans l’univers de SIPPEC
            </h2>
          </div>

          {/* Widescreen video frame */}
          <div className="relative aspect-[16/9] max-w-5xl mx-auto bg-brand-ink/90 shadow-2xl border border-white/10 overflow-hidden">
            <video
              ref={videoRef}
              src="/carriere_timelipse.mp4"
              autoPlay
              loop
              muted={isMuted}
              className="w-full h-full object-cover"
              onError={(e) => {
                // If the user's specific timelapse video is missing, we gracefully fallback
                (e.target as HTMLVideoElement).src = '/notre-histoire-video.mp4'
              }}
            />

            {/* Video Controls overlay */}
            <div className="absolute bottom-6 right-6 z-20 flex gap-2">
              <button
                onClick={togglePlay}
                className="bg-brand-ink/95 hover:bg-brand-orange text-white p-3.5 border border-white/10 transition-transform hover:scale-105"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={toggleMute}
                className="bg-brand-ink/95 hover:bg-brand-orange text-white p-3.5 border border-white/10 transition-transform hover:scale-105"
                title={isMuted ? 'Activer le son' : 'Couper le son'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
            
            <div className="absolute top-4 left-4 bg-brand-ink/90 border-l border-brand-orange px-3 py-1.5 text-[9px] font-condensed tracking-widest uppercase">
              SIPPEC // DIRECT FACTORY TIMELAPSE SCREEN
            </div>
          </div>

        </div>
      </section>

      {/* ── 3. METIERS, PROFILS & AMBITION COMMUNE ─────────────────────────── */}
      <section className="py-32 bg-white relative border-b border-brand-light-gray/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-start mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                NOTRE ADN DE TRAVAIL
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-brand-ink uppercase tracking-wide leading-none mb-6">
                L’engagement autour <br />
                <span className="text-brand-blue">d'une ambition commune</span>
              </h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6 lg:border-l lg:border-brand-light-gray/60 lg:pl-10 text-brand-steel text-sm sm:text-base leading-relaxed"
            >
              <p className="mb-6">
                Nous avons à notre effectif près de 600 employés qui adoptent tous la priorité qualité. Dynamisme, professionnalisme et rigueur sont au rendez-vous pour une meilleure gestion du système de management de la qualité. Nous travaillons sur la persévérance de ces valeurs pour les présents et nous comptons sur l’implication des employés à venir.
              </p>
              <p className="font-semibold text-brand-ink uppercase text-xs tracking-wider">
                Découvrez nos profils :
              </p>
              <p className="text-xs text-brand-steel mt-2">
                Sippec ce sont des métiers existants et à inventer, du commerce à la finance, des achats aux IT, de la logistique aux ressources humaines, qui s’exercent en usine, sur entrepôt, ou dans nos services communication. Sippec ce sont des opportunités de parcours à l’international au sein de l’UEMOA dans 9 pays en Afrique.
              </p>
            </motion.div>
          </div>

          {/* Grid of Profiles - SPACIOUS & INTERACTIVE */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {profils.map((prof, idx) => (
              <motion.div 
                key={prof.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-brand-concrete/30 border border-brand-light-gray p-8 flex flex-col justify-between h-[300px] relative group hover:border-brand-cyan transition-all duration-300"
              >
                {/* Asymmetrical corner decorations */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-light-gray/40 group-hover:border-brand-cyan transition-colors" />
                
                <div>
                  <span className="font-display text-4xl text-outline mb-4 block">{`0${idx + 1}`}</span>
                  <h3 className="font-display text-xl text-brand-ink uppercase tracking-wide mb-3">
                    {prof.title}
                  </h3>
                  <p className="font-sans text-brand-steel text-xs leading-relaxed line-clamp-3">
                    {prof.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-light-gray/50 flex justify-between items-center mt-4">
                  <button
                    onClick={() => setActiveProfile(prof)}
                    className="font-condensed text-[11px] font-black tracking-widest text-brand-blue hover:text-brand-cyan transition-colors uppercase cursor-pointer"
                  >
                    Lire plus
                  </button>
                  <ArrowRight className="w-4 h-4 text-brand-steel group-hover:translate-x-1 group-hover:text-brand-cyan transition-all" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 4. NOS OFFRES EN COURS & ACTION BLOCK ─────────────────────────── */}
      <section className="py-24 bg-white border-b border-brand-light-gray/60 relative bg-dot-grid opacity-90">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
            OPPORTUNITÉS IMMÉDIATES
          </span>
          <h2 className="font-display text-5xl sm:text-6xl text-brand-ink uppercase tracking-wide mb-6">
            Nos Offres en cours
          </h2>
          <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-10">
            Intéressé(e) par un parcours de carrière au sein de nos usines ou de nos équipes logistiques ? Cliquez ci-dessous pour postuler.
          </p>

          <a 
            href="#apply-form"
            className="group inline-flex items-center justify-between gap-8 bg-brand-blue text-white font-condensed font-black tracking-widest text-xs uppercase px-10 py-5 hover:bg-brand-cyan transition-colors shadow-md"
          >
            <span>Voir toutes nos offres</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>
      </section>

      {/* ── 5. FORMULAIRE DE TRANSMISSION DE CANDIDATURE ────────────────────── */}
      <section id="apply-form" className="py-28 bg-[#e8eff5] relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white border border-brand-light-gray p-8 md:p-12 relative shadow-2xl">
            <div className="absolute top-0 left-0 w-1.5 bg-brand-cyan h-full" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-light-gray/40" />

            <div className="mb-10">
              <span className="font-condensed text-[10px] tracking-widest text-brand-steel block uppercase mb-1">
                B2B HUMAN RESOURCES SHEET
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-brand-ink uppercase tracking-wide leading-none">
                FORMULAIRE DE CANDIDATURE
              </h2>
            </div>

            {submitted ? (
              <div className="py-12 text-center max-w-md mx-auto">
                <div className="w-16 h-16 border border-brand-cyan bg-brand-cyan/5 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-brand-cyan" />
                </div>
                <h3 className="font-display text-2xl text-brand-ink uppercase mb-2">Dossier Transmis !</h3>
                <p className="font-sans text-brand-steel text-sm leading-relaxed mb-8">
                  Votre candidature a bien été enregistrée. Notre département des Ressources Humaines examinera votre profil sous 7 jours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    generateCaptcha()
                    setForm({ nom: '', email: '', telephone: '', profil: 'controleur-qualite', message: '', captchaInput: '' })
                  }}
                  className="bg-brand-blue text-white font-condensed font-black tracking-widest uppercase text-xs px-8 py-4 hover:bg-brand-cyan transition-colors rounded-none"
                >
                  Envoyer une autre candidature
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div>
                  <label htmlFor="profil" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                    PROFIL CIBLE / POSTE *
                  </label>
                  <select
                    id="profil"
                    value={form.profil}
                    onChange={(e) => setForm({ ...form, profil: e.target.value })}
                    className="w-full bg-brand-concrete text-brand-ink font-sans text-xs px-4 py-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none appearance-none cursor-pointer"
                  >
                    {profils.map(p => (
                      <option key={p.id} value={p.id}>{p.title}</option>
                    ))}
                    <option value="autre">Autre métier / Candidature spontanée</option>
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
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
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
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                    />
                  </div>
                </div>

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
                    className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-2">
                    LETTRE DE MOTIVATION & PROFIL *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    placeholder="DÉCRIVEZ VOTRE MOTIVATION ICI..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-brand-light-gray/60">
                  <label htmlFor="captchaInput" className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan block uppercase mb-2">
                    SÉCURITÉ ANTI-ROBOTS *
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                    <div className="bg-brand-concrete border border-brand-light-gray px-6 py-3 font-display text-lg tracking-wider text-brand-blue flex items-center gap-3 shrink-0 select-none">
                      <span>{mounted ? `${captcha.num1} + ${captcha.num2}` : '... + ...'} = ?</span>
                    </div>
                    <input
                      id="captchaInput"
                      type="number"
                      required
                      placeholder="SAISISSEZ LE RÉSULTAT..."
                      value={form.captchaInput}
                      onChange={(e) => setForm({ ...form, captchaInput: e.target.value })}
                      className="w-full bg-brand-concrete text-brand-ink placeholder-brand-steel/50 font-sans text-xs px-4 py-3.5 border border-brand-light-gray focus:border-brand-cyan outline-none rounded-none"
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
                      <span>TRANSMISSION DU DOSSIER...</span>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    </>
                  ) : (
                    <>
                      <span>TRANSMETTRE MA CANDIDATURE</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* ── 6. DYNAMIC PROFILE MODAL ────────────────────────────────────────── */}
      <AnimatePresence>
        {activeProfile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark-navy/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-brand-light-gray w-full max-w-lg p-8 relative shadow-2xl text-brand-ink rounded-none"
            >
              <button 
                onClick={() => setActiveProfile(null)}
                className="absolute top-4 right-4 text-brand-steel hover:text-brand-ink transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <span className="font-condensed text-[10px] font-bold text-brand-cyan tracking-widest block uppercase mb-1">
                  Métier SIPPEC
                </span>
                <h3 className="font-display text-2.5xl uppercase text-brand-blue mb-4 border-b border-brand-light-gray pb-2">
                  {activeProfile.title}
                </h3>
                <p className="font-sans text-xs text-brand-steel leading-relaxed mb-6">
                  {activeProfile.desc}
                </p>
                
                <h4 className="font-condensed text-[11px] font-black tracking-widest text-brand-ink uppercase mb-3">
                  Missions Principales :
                </h4>
                <ul className="space-y-2 font-sans text-xs text-brand-ink mb-8">
                  {activeProfile.missions.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-brand-cyan mt-0.5 shrink-0" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => handleApplyClick(activeProfile)}
                  className="w-full inline-flex items-center justify-between gap-6 bg-brand-blue text-white font-condensed font-black tracking-widest text-[11px] px-6 py-4 hover:bg-brand-cyan transition-colors uppercase text-center cursor-pointer"
                >
                  <span>Postuler pour ce profil</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  )
}
