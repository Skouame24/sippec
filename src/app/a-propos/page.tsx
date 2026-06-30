'use client'

import Link from 'next/link'
import { ArrowRight, Play, Pause, Award, CheckCircle, FileText, Compass, Eye, Shield } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function AProposPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [activeTab, setActiveTab] = useState<'histoire' | 'dates' | 'chiffres' | 'certifications'>('histoire')

  useEffect(() => {
    // Autoplay the video on component mount
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay blocked, user interaction required:", err)
        setIsPlaying(false)
      })
    }
  }, [])

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play().catch(() => {})
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Active color for the live paint palette preview
  const [selectedColor, setSelectedColor] = useState({ name: 'ROYAL BLEU OUTREMER', hex: '#005081', desc: 'Le bleu profond de notre charte, symbole de protection et de solidité.' })

  const colorsList = [
    { name: 'ROYAL BLEU OUTREMER', hex: '#005081', desc: 'Le bleu profond de notre charte, symbole de protection et de solidité.' },
    { name: 'CHAMPION CYAN ÉLECTRIQUE', hex: '#00a8e6', desc: 'Un bleu éclatant et dynamique, représentant l\'eau courante et le flux.' },
    { name: 'BÉTON CHAUD IVOIRIEN', hex: '#f8f9fa', desc: 'Une nuance claire et minérale inspirée de la terre et des sables locaux.' },
    { name: 'ORANGE SIGNALTÉIQUE', hex: '#E8521A', desc: 'La couleur de la matière brute en fusion, l\'énergie industrielle pure.' }
  ]

  return (
    <main className="min-h-screen bg-white text-brand-ink">
      
      {/* ── 1. SOFT COLOR HERO BANNER (COLOR BLOCK BACKGROUND) ────────────────── */}
      <section className="relative pt-28 pb-16 bg-[#e8eff5] border-b border-brand-light-gray/60 overflow-hidden">
        {/* Fine background engineering grid lines */}
        <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-brand-light-gray/45 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 left-[60%] w-[1px] bg-brand-light-gray/45 pointer-events-none hidden md:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Giant Typography */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <div className="flex items-center gap-2 border border-brand-light-gray bg-white/50 px-3 py-1 mb-6 shadow-sm">
              <span className="font-condensed text-[10px] font-black tracking-widest text-brand-cyan">
                DOC.REF // PRESENTATION INSTITUTIONNELLE
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] uppercase tracking-tight text-brand-ink mb-6">
              LA QUALITÉ <br />
              <span className="text-brand-blue">EST NOTRE</span> <br />
              <span className="text-outline">PRIORITÉ.</span>
            </h1>

            <p className="font-sans text-brand-steel text-sm sm:text-base leading-relaxed max-w-lg mt-4 border-l-2 border-brand-cyan pl-6">
              Depuis 2011, SIPPEC conçoit, teste et fabrique en Côte d'Ivoire les solutions de plasturgie et de peinture qui soutiennent le développement urbain et l'adduction d'eau en Afrique de l'Ouest.
            </p>
          </div>

          {/* Right Column - Asymmetric Layout somatic elements */}
          <div className="lg:col-span-4 self-stretch flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-brand-light-gray/60 pt-8 lg:pt-0 lg:pl-12">
            <div>
              <span className="font-condensed text-[10px] font-black tracking-widest text-brand-steel uppercase block mb-6">
                QUICK NAVIGATION SYSTEM
              </span>
              <nav className="space-y-4">
                {[
                  { id: 'histoire', num: '01', label: 'Notre Histoire & Vidéo' },
                  { id: 'mot-admin', num: '02', label: 'Mot de l\'Administrateur' },
                  { id: 'timeline', num: '03', label: 'Timeline Chronologique' },
                  { id: 'chiffres', num: '04', label: 'Indicateurs & CA' },
                  { id: 'certif', num: '05', label: 'Assurance Qualité' }
                ].map((item) => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-4 py-2 border-b border-brand-light-gray/60 hover:border-brand-cyan transition-colors"
                  >
                    <span className="font-display text-lg text-brand-cyan tracking-wider">{item.num}</span>
                    <span className="font-condensed text-[13px] uppercase tracking-wider font-bold text-brand-ink group-hover:text-brand-cyan transition-colors">
                      {item.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-brand-cyan" />
                  </a>
                ))}
              </nav>
            </div>

            {/* Industrial Stamp */}
            <div className="mt-8 bg-white border border-brand-light-gray p-6 relative">
              <div className="absolute top-0 right-0 w-2 h-2 bg-brand-cyan" />
              <span className="font-condensed text-[9px] tracking-widest text-brand-steel block uppercase mb-1">HQ LOCATION</span>
              <span className="font-display text-lg tracking-wider text-brand-blue uppercase">ABIDJAN / YOPOUGON NDOTRÉ</span>
              <span className="font-sans text-[10px] text-brand-steel block mt-2">Complexe industriel de 50 000 m² dédié au second œuvre du bâtiment.</span>
            </div>
          </div>

        </div>
      </section>

      {/* ── 2. NARRATIVE SPREAD: NOTRE HISTOIRE & VIDEO ──────────────────────── */}
      <section id="histoire" className="py-28 bg-brand-concrete border-b border-brand-light-gray bg-dot-grid relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Story Text (7 cols) */}
            <div className="lg:col-span-7">
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                ORIGINES & RAISON D'ÊTRE
              </span>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide uppercase leading-[0.95] text-brand-ink mb-10">
                L'AMBITION D'UN <br />
                <span className="text-brand-blue">DEVELOPPEMENT SANS FAILLE</span>
              </h2>

              <div className="space-y-6 text-brand-steel text-sm sm:text-base leading-relaxed max-w-xl">
                <p>
                  SIPPEC est née d’un constat évident : les chantiers d'Afrique de l'Ouest méritent des matériaux d'une rigueur absolue. L'eau potable et l'aménagement urbain étant les fondations du développement national, nous avons structuré nos usines autour d'une exigence de qualité stricte.
                </p>
                <p>
                  Nous fabriquons pour les plombiers, les peintres, les ingénieurs et les bâtisseurs de demain. Nos tubes PVC et PE acheminent l'eau propre. Nos cuves la stockent. Nos gammes de peintures <strong className="text-brand-ink font-bold">ROYAL©</strong> et <strong className="text-brand-ink font-bold">CHAMPION©</strong> décorent et étanchéifient les édifices du pays.
                </p>
                <p>
                  Nous ne croyons pas aux compromis. C'est pourquoi nous investissons massivement dans la formation locale, la certification de nos installations et le suivi de chaque mètre de produit quittant nos laboratoires.
                </p>
              </div>

              {/* Dynamic Live Paint Color Preview - Emotional Interactive Element */}
              <div className="mt-12 border border-brand-light-gray bg-[#fbfbfb] p-6 max-w-xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-8 h-8 bg-brand-cyan/10 flex items-center justify-center border-b border-l border-brand-light-gray">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                </div>
                
                <span className="font-condensed text-[10px] font-black tracking-widest text-brand-steel block uppercase mb-4">
                  STUDIO DÉMONSTRATEUR // NUANCIER ÉMOTIONNEL
                </span>
                
                <div className="grid sm:grid-cols-2 gap-6 items-stretch">
                  {/* Colored Room Vector Simulator */}
                  <div className="relative h-44 bg-brand-concrete border border-brand-light-gray overflow-hidden flex items-center justify-center group shadow-inner">
                    {/* Dynamic wall background */}
                    <div 
                      className="absolute inset-0 transition-all duration-700 ease-out" 
                      style={{ backgroundColor: selectedColor.hex }}
                    >
                      {/* Shadow gradient for 3D room depth */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-black/15 to-transparent" />
                      {/* Ambient light beam from top-right */}
                      <div className="absolute top-0 right-0 w-[140%] h-[160%] bg-gradient-to-b from-white/20 via-transparent to-transparent -rotate-45 transform origin-top-right pointer-events-none" />
                      {/* Fine architectural grid texture */}
                      <div className="absolute inset-0 bg-dot-grid opacity-[0.12] pointer-events-none" />
                    </div>
                    
                    {/* Room vector silhouettes (Sofa, Lamp, Table, Baseboard) */}
                    <svg viewBox="0 0 200 120" className="absolute inset-0 w-full h-full text-white/80 drop-shadow-md select-none pointer-events-none" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
                      {/* Baseboard line */}
                      <line x1="0" y1="105" x2="200" y2="105" className="stroke-white/40 stroke-2" />
                      {/* Floor lines */}
                      <line x1="0" y1="112" x2="200" y2="112" className="stroke-white/15" />
                      <line x1="40" y1="105" x2="20" y2="120" className="stroke-white/20" />
                      <line x1="120" y1="105" x2="110" y2="120" className="stroke-white/20" />
                      
                      {/* Modern Sofa */}
                      {/* Backrest */}
                      <rect x="75" y="62" width="50" height="38" rx="4" fill="rgba(255,255,255,0.85)" className="stroke-brand-ink/10" />
                      {/* Cushion */}
                      <rect x="70" y="78" width="60" height="15" rx="3" fill="rgba(255,255,255,0.95)" className="stroke-brand-ink/20" />
                      {/* Sofa Legs */}
                      <line x1="80" y1="93" x2="75" y2="108" className="stroke-brand-ink/80 stroke-[1.5]" />
                      <line x1="120" y1="93" x2="125" y2="108" className="stroke-brand-ink/80 stroke-[1.5]" />
                      
                      {/* Poster frame on the wall */}
                      <rect x="140" y="20" width="35" height="45" rx="1" fill="rgba(255,255,255,0.15)" className="stroke-white/30 stroke-[1.2]" />
                      <path d="M145,50 L153,42 L160,49 L168,44" className="stroke-white/50" />
                      <circle cx="149" cy="30" r="1.5" fill="white" className="stroke-none" />

                      {/* Floor Lamp */}
                      <path d="M28,105 L28,40" className="stroke-brand-ink/70 stroke-[1.5]" />
                      <path d="M28,40 Q28,30 38,30 L45,30" className="stroke-brand-ink/70 stroke-[1.5]" />
                      <polygon points="40,30 55,25 50,40" fill="white" className="stroke-brand-ink/20" />
                      {/* Lamp light cone */}
                      <polygon points="48,38 75,105 25,105" fill="rgba(255,255,255,0.15)" className="stroke-none" />
                    </svg>
                    
                    <span className="absolute bottom-3 left-3 bg-brand-ink/90 text-white font-condensed text-[8px] tracking-widest px-2.5 py-1 uppercase font-bold z-10 border border-brand-cyan/20">
                      Rendu Mur Béton
                    </span>
                  </div>

                  {/* Selection details */}
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-2.5 h-2.5 inline-block border border-brand-ink/10" style={{ backgroundColor: selectedColor.hex }} />
                        <span className="text-[9px] font-condensed font-black tracking-widest text-brand-cyan uppercase">
                          PEINTURE ROYAL & CHAMPION
                        </span>
                      </div>
                      <h4 className="font-display text-xl text-brand-ink uppercase tracking-wide leading-tight mb-2">
                        {selectedColor.name}
                      </h4>
                      <p className="font-sans text-[11px] text-brand-steel leading-relaxed">
                        {selectedColor.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-brand-light-gray flex items-center justify-between text-[10px] font-mono text-brand-steel">
                      <span>VAL: {selectedColor.hex}</span>
                      <span className="font-condensed font-bold text-brand-blue tracking-wider">APPLIQUÉ</span>
                    </div>
                  </div>
                </div>

                {/* Color swatches with premium styling */}
                <div className="grid grid-cols-4 gap-3 mt-5 pt-5 border-t border-brand-light-gray">
                  {colorsList.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`group relative flex flex-col items-center gap-1 p-1 transition-all duration-300 focus:outline-none ${
                        selectedColor.name === color.name ? 'scale-105' : 'hover:scale-102'
                      }`}
                    >
                      <div 
                        className={`w-full h-8 rounded-none border transition-all duration-300 relative ${
                          selectedColor.name === color.name 
                            ? 'border-brand-ink shadow-md' 
                            : 'border-brand-light-gray group-hover:border-brand-steel'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {selectedColor.name === color.name && (
                          <span className="absolute inset-[2px] border border-white pointer-events-none" />
                        )}
                      </div>
                      <span className={`text-[8px] font-condensed tracking-tighter uppercase font-bold truncate w-full text-center ${
                        selectedColor.name === color.name ? 'text-brand-blue font-black' : 'text-brand-steel group-hover:text-brand-ink'
                      }`}>
                        {color.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Video & Player Frame (5 cols) */}
            <div className="lg:col-span-5 relative lg:sticky lg:top-24">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-cyan/30 pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-cyan/30 pointer-events-none" />

              <div className="relative aspect-[4/5] bg-brand-light-gray overflow-hidden shadow-2xl border border-brand-light-gray">
                <video
                  ref={videoRef}
                  src="/notre-histoire-video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover grayscale-[15%] contrast-[105%]"
                />
                
                {/* Visual Audio Waveform representation */}
                <div className="absolute inset-x-0 bottom-14 h-8 bg-gradient-to-t from-brand-ink/60 to-transparent flex items-end gap-[2px] px-4 pb-2 pointer-events-none">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <span 
                      key={i} 
                      className={`w-[2px] bg-brand-cyan/70 transition-all`}
                      style={{ 
                        height: isPlaying ? `${Math.floor(Math.random() * 20) + 4}px` : '4px',
                        transitionDuration: '300ms'
                      }}
                    />
                  ))}
                </div>

                {/* Video Play Switcher Overlay */}
                <div className="absolute inset-0 bg-brand-navy/10 flex items-center justify-center">
                  <button
                    onClick={toggleVideo}
                    className="w-16 h-16 bg-brand-blue hover:bg-brand-cyan text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 border border-brand-cyan/30"
                  >
                    {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5 fill-current" />}
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-brand-ink/95 px-4 py-2 flex justify-between items-center text-[10px] text-brand-concrete">
                  <span className="font-condensed tracking-widest uppercase">AUDIOVISUEL // L'HISTOIRE SIPPEC</span>
                  <span className="font-bold">{isPlaying ? 'PLAYING' : 'MUTED'}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. CORRESPONDANCE: MOT DE L'ADMINISTRATEUR ────────────────────────── */}
      <section id="mot-admin" className="py-28 bg-brand-ink text-brand-concrete relative overflow-hidden bg-dot-grid-white border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Box - Executive context */}
            <div className="lg:col-span-4 flex flex-col justify-between border-l border-white/10 pl-6 lg:sticky lg:top-24">
              <div>
                <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                  ADMINISTRATION GÉNÉRALE
                </span>
                <h3 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wider leading-none mb-2">
                  LE MOT DE <br />
                  <span className="text-outline-white">L'EXÉCUTIF</span>
                </h3>
                <p className="font-condensed text-[13px] uppercase tracking-wider text-brand-steel font-black">
                  WAEL SEKLAOUI
                </p>
                <p className="font-sans text-[10px] text-brand-cyan uppercase tracking-widest font-semibold mt-1">
                  Administrateur Général SIPPEC
                </p>
              </div>

              <div className="mt-12 bg-white/5 border border-white/10 p-5 hidden lg:block">
                <span className="font-condensed text-[9px] tracking-widest text-brand-steel block uppercase mb-1">
                  PLATPLATEFORME LOGISTIQUE
                </span>
                <span className="font-display text-lg tracking-wider text-white uppercase block">
                  50 000 M² À YOPOUGON
                </span>
                <p className="font-sans text-[10px] text-brand-concrete/60 mt-2 leading-relaxed">
                  Infrastructures modernes capables de gérer la complexité des flux de distribution en Afrique de l'Ouest.
                </p>
              </div>
            </div>

            {/* Right Box - Styled Letter Archive */}
            <div className="lg:col-span-8 bg-brand-dark-navy border border-white/10 p-8 md:p-14 relative shadow-2xl">
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-cyan" />
              
              <span className="font-condensed text-[9px] tracking-widest text-brand-steel block uppercase mb-8">
                CORRESPONDANCE OFFICIELLE // DG-2026-A
              </span>

              <div className="font-sans text-brand-concrete/80 text-sm sm:text-base leading-relaxed space-y-6">
                <p className="font-bold text-white text-lg">Chers Partenaires,</p>
                
                <p>
                  Depuis son origine, l’équipe SIPPEC s’est mise à votre service et à votre écoute pour répondre d’une manière réactive à vos attentes. Nos services sont là pour vous accompagner à chaque étape de votre investissement, présents pour répondre à vos besoins durant l’exploitation de votre projet et en assurer le succès. 
                </p>
                <p>
                  Tous les jours nous continuons à renforcer notre expertise et notre savoir-faire, ainsi que nos prestations et infrastructures pour devenir le <strong className="text-white">référent Africain</strong> de la fourniture de tubes et accessoires en PVC, PE et PP ainsi que de peintures et de tout autre matériau de construction en produits chimiques. Nous nous sommes dotés en 2018 d’une plateforme logistique de 50 000 m², capable de gérer différents flux adaptés aux contraintes spécifiques inhérentes à nos métiers.
                </p>
                
                {/* Cinematic editorial layout quote block */}
                <div className="border-l-2 border-brand-cyan pl-6 my-8 py-1.5">
                  <p className="font-display text-2xl sm:text-3xl text-white tracking-wide uppercase leading-tight">
                    « SIPPEC a doublé ses capacités et déploie un programme d’implantation de nouveaux métiers pour le second œuvre du BTP. »
                  </p>
                </div>

                <p>
                  Nous sommes à l’heure actuelle les seuls acteurs en Afrique de l’Ouest à être capables de gérer ce type de flux caractéristique de nos métiers. Mais ce dont nous sommes le plus fiers aujourd’hui, ce n’est pas uniquement notre performance logistique, mais surtout la complémentarité des expertises de nos équipes.
                </p>
                <p>
                  Ainsi, nous sommes en capacité de vous apporter une chaîne de valeur complète : Nos technico-commerciaux itinérants et sédentaires identifient votre besoin et le traduisent techniquement auprès de notre bureau d’études. Nos experts dédiés au paramétrage de vos bases de données intègrent la gestion de vos besoins dans vos chantiers. Nous adaptons nos livraisons pour répondre à vos contraintes d'organisations spécifiques et vous accompagnons dans l’amélioration de vos ouvrages.
                </p>
                <p>
                  Pour conclure, nous avons choisi de nous spécialiser au service de votre métier et toute notre énergie vous est consacrée. Au plaisir de vous rencontrer et de contribuer à l’atteinte de vos objectifs !
                </p>
              </div>

              {/* Signature block */}
              <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-end">
                <div>
                  <p className="font-display text-xl text-white tracking-wider uppercase">WAEL SEKLAOUI</p>
                  <p className="font-condensed text-[10px] text-brand-cyan uppercase tracking-widest font-black">Administrateur Général</p>
                </div>
                <div className="w-20 h-10 border border-white/10 flex items-center justify-center opacity-30">
                  <span className="font-condensed text-[9px] uppercase tracking-widest text-brand-steel font-bold">SEAL</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── 4. BRAND TIMELINE: INTERCONNECTED BLUEPRINT TUBES (DATES CLÉS) ── */}
      <section id="timeline" className="py-28 bg-brand-concrete border-b border-brand-light-gray relative overflow-hidden bg-dot-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-20">
            <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
              REPÈRES TEMPORELS
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide uppercase text-brand-ink">
              DATES CLÉS DU JALON
            </h2>
            <p className="font-sans text-brand-steel text-sm max-w-xl mx-auto mt-2">
              Une trajectoire de croissance industrielle interconnectée, reliant la fondation technique à la finition esthétique.
            </p>
          </div>

          {/* The Pipeline Timeline - SVG blueprints representing interconnected tubes */}
          <div className="relative">
            {/* The horizontal connecting pipe */}
            <div className="absolute top-1/2 left-0 right-0 h-4 bg-brand-blue border-y-2 border-brand-cyan-vibrant -translate-y-1/2 hidden lg:block shadow-[0_0_15px_rgba(0,168,230,0.2)]">
              {/* Internal flow animation dots */}
              <div className="absolute top-0 bottom-0 left-[20%] w-4 bg-brand-cyan animate-pulse" />
              <div className="absolute top-0 bottom-0 left-[50%] w-4 bg-brand-cyan animate-pulse" style={{ animationDelay: '0.4s' }} />
              <div className="absolute top-0 bottom-0 left-[80%] w-4 bg-brand-cyan animate-pulse" style={{ animationDelay: '0.8s' }} />
            </div>

            <div className="grid lg:grid-cols-4 gap-8 relative z-10">
              {[
                { year: '2011', title: 'NAISSANCE DE SIPPEC', desc: 'Fondation et implantation des premières extrudeuses de tubes PVC et PE pour répondre aux besoins d\'adduction d\'eau.' },
                { year: '2018', title: 'DIVISION PEINTURE ROYAL©', desc: 'Lancement de la gamme de peinture ROYAL© et création de la SIPPEC Académie (formation gratuite des artisans).' },
                { year: '2019', title: 'COMPLEXE INDUSTRIEL NDOTRÉ', desc: 'Inauguration officielle du complexe de 50 000 m² à Yopougon réunissant usines, labos et logistique.' },
                { year: '2020', title: 'AUTOMATISATION GLOBALE', desc: 'Modernisation des lignes, doublement des capacités de production et extension de l\'offre BTP.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-brand-light-gray p-6 flex flex-col justify-between h-72 shadow-sm relative group hover:border-brand-cyan transition-colors">
                  {/* Pipeline joint connection overlay on hover */}
                  <div className="absolute -top-3 left-6 bg-brand-cyan text-white font-display text-sm tracking-wider px-3.5 py-0.5 leading-none">
                    {item.year}
                  </div>
                  
                  {/* Connecting vertical tube indicator for mobile */}
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-brand-blue group-hover:bg-brand-cyan transition-colors" />

                  <div className="mt-4">
                    <span className="font-condensed text-[9px] tracking-widest text-brand-steel uppercase font-bold block mb-1">
                      ETAPE {idx + 1}
                    </span>
                    <h4 className="font-display text-lg text-brand-ink uppercase leading-tight mb-3">
                      {item.title}
                    </h4>
                    <p className="font-sans text-brand-steel text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-brand-steel border-t border-brand-light-gray/60 pt-3">
                    <span className="font-condensed tracking-widest uppercase">CONSTRUCTION STATE</span>
                    <span className="font-bold text-brand-blue">DONE</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ── 5. NUMERICS: CHIFFRES CLÉS & CHIFFRE D'AFFAIRES ──────────────────── */}
      <section id="chiffres" className="py-28 bg-brand-concrete border-b border-brand-light-gray relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Block - Text and Numbers */}
            <div className="lg:col-span-5">
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                INDICATEURS DE PERFORMANCE
              </span>
              <h2 className="font-display text-5xl sm:text-6xl tracking-wide uppercase leading-[0.95] text-brand-ink mb-6">
                RÉSULTATS ET <br />
                <span className="text-brand-blue">CHIFFRES CLÉS</span>
              </h2>
              
              <p className="font-sans text-brand-steel text-sm leading-relaxed mb-10 max-w-lg">
                La force industrielle de la SIPPEC se mesure dans la croissance continue de son chiffre d'affaires, de ses volumes de stockage et du nombre d'emplois directs générés en Côte d'Ivoire.
              </p>

              {/* Statistical Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '50 000 m²', label: 'Plateforme Logistique' },
                  { value: '+4 000', label: 'Artisans Certifiés Académie' },
                  { value: 'Doublement', label: 'Capacités en 2020' },
                  { value: '201-500', label: 'Collaborateurs Directs' }
                ].map((stat, i) => (
                  <div key={i} className="border border-brand-light-gray bg-white p-6 relative">
                    {/* Tiny blueprint vertical bar */}
                    <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-brand-blue" />
                    <span className="font-display text-3xl text-brand-ink block leading-none mb-1">{stat.value}</span>
                    <span className="font-condensed text-[9px] text-brand-steel uppercase tracking-widest font-black block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Block - Turnover Image Asset */}
            <div className="lg:col-span-7 relative group">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-cyan/20 pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-cyan/20 pointer-events-none" />

              <div className="relative bg-white border border-brand-light-gray p-4 shadow-2xl overflow-hidden">
                <div className="overflow-hidden bg-brand-concrete">
                  <img
                    src="/sippec-chiffres.jpg"
                    alt="Chiffres d'affaires et statistiques financières SIPPEC"
                    className="w-full h-auto object-cover grayscale-[10%] transition-transform duration-700 group-hover:scale-[1.03]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
                
                {/* Blueprint tag */}
                <div className="mt-4 pt-3 border-t border-brand-light-gray flex justify-between items-center text-[10px] text-brand-steel">
                  <span className="font-condensed tracking-widest uppercase">FIGURE 02 // TRAJECTOIRE DE CROISSANCE CA</span>
                  <span className="font-bold">CONSOLIDE</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── 6. COMPLIANCE: CERTIFICATIONS (MANAGEMENT & PRODUITS) ────────────── */}
      <section id="certif" className="py-28 bg-brand-ink text-brand-concrete relative overflow-hidden bg-dot-grid-white border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left box - Cert assets image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-cyan/20 pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-cyan/20 pointer-events-none" />

              <div className="relative bg-brand-dark-navy border border-white/10 p-6 shadow-2xl">
                <img
                  src="/certif/placeholder-squarre.png"
                  alt="SIPPEC Certifications et Normes"
                  className="w-full aspect-square object-contain opacity-70"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
                
                {/* Fallback graphical layout */}
                <div className="flex flex-col items-center justify-center p-12 border border-white/5 bg-white/5 text-center">
                  <Award className="w-16 h-16 text-brand-cyan mb-4 animate-pulse shadow-[0_0_15px_rgba(0,168,230,0.3)]" />
                  <span className="font-display text-2xl text-white tracking-wider uppercase mb-1">PRODUIT CERTIFIÉ</span>
                  <span className="font-condensed text-[9px] text-brand-steel uppercase tracking-widest font-black">
                    DIRECTION ASSURANCE QUALITÉ
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-white/15 text-[10px] text-brand-steel flex justify-between">
                  <span className="font-condensed tracking-widest uppercase">LAB CERTIFICATION CODES</span>
                  <span className="font-bold text-brand-cyan">ISO APPROVED</span>
                </div>
              </div>
            </div>

            {/* Right box - Cert descriptions */}
            <div className="lg:col-span-7">
              <span className="font-condensed text-[11px] font-black tracking-widest text-brand-cyan uppercase block mb-3">
                MANAGEMENT DE LA QUALITÉ
              </span>
              <h2 className="font-display text-5xl sm:text-6xl tracking-wide uppercase leading-[0.95] text-white mb-8">
                LA PRIORITÉ QUALITÉ <br />
                <span className="text-outline-white">PASSE PAR LA CERTIFICATION</span>
              </h2>
              
              <p className="font-sans text-brand-concrete/70 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
                Notre démarche qualité s'appuie sur la certification systématique de notre management et de nos produits par des organismes nationaux et internationaux certifiés.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: 'ISO 9001:2015',
                    subtitle: 'Système de Management de la Qualité',
                    desc: 'Certification internationale validant l\'ensemble de nos processus d\'approvisionnement, d\'extrusion, de formulation chimique et de livraison logistique.'
                  },
                  {
                    title: 'NI 8501:2017',
                    subtitle: 'Norme Nationale de Conformité Ivoirienne',
                    desc: 'Garantie légale ivoirienne prouvant que nos conduits PVC et peintures répondent précisément aux exigences et aux contraintes mécaniques du territoire.'
                  }
                ].map((cert, idx) => (
                  <div key={idx} className="flex gap-4 p-5 bg-white/5 border border-white/10 hover:border-brand-cyan transition-colors duration-300">
                    <CheckCircle className="w-5 h-5 text-brand-cyan shrink-0 mt-1" />
                    <div>
                      <h4 className="font-display text-xl text-white tracking-wider uppercase mb-1">{cert.title}</h4>
                      <p className="font-condensed text-[10px] text-brand-cyan uppercase tracking-widest font-black mb-2">{cert.subtitle}</p>
                      <p className="font-sans text-brand-concrete/65 text-xs leading-relaxed">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── 7. NEWSLETTER SPREAD (BLUE GRADIENT) ──────────────────────────────── */}
      <section className="py-24 bg-gradient-to-r from-brand-blue via-brand-cyan-vibrant to-brand-cyan text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-white/5 pointer-events-none" />
        <div className="absolute top-0 bottom-0 left-[80%] w-[1px] bg-white/5 pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-condensed text-[11px] font-black tracking-widest text-white uppercase block mb-3">
            LETTRE D'ACTUALITÉS DE LA SIPPEC
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-[0.95] mb-6 text-white">
            RECEVEZ NOS ACTUALITÉS INDUSTRIELLES
          </h2>
          <p className="font-sans text-white/80 text-sm max-w-xl mx-auto mb-10">
            Soyez les premiers informés de nos lancements produits, guides de mise en œuvre techniques et recommandations de chantiers.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="VOTRE ADRESSE EMAIL PROFESSIONNELLE..."
              className="bg-brand-concrete text-brand-ink placeholder-brand-steel/60 font-condensed font-bold tracking-wider text-xs px-6 py-4.5 outline-none rounded-none border border-brand-light-gray focus:border-brand-blue w-full"
              required
            />
            <button
              type="submit"
              className="group flex items-center justify-between gap-6 bg-brand-ink text-white font-condensed font-black uppercase tracking-widest text-xs px-8 py-4.5 hover:bg-brand-blue hover:text-white transition-colors duration-300 rounded-none shrink-0"
            >
              <span>S'INSCRIRE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </section>

    </main>
  )
}
