import { useEffect, useRef, useState } from "react";
import LhoAI from "./LhoAI.jsx";
import {
  ArrowRight, ArrowUpRight, Menu, X, ShieldCheck, Code2, Network,
  Zap, Smartphone, Globe2, Mail, MapPin, Search, LifeBuoy, BookOpen,
  Wifi, Monitor, Wrench, GraduationCap, ChevronRight, ChevronDown, Send, CheckCircle2, Maximize2
} from "lucide-react";

const services = [
  { id: "expertise-developpement", icon: Code2, number: "01", title: "Développement informatique", text: "Création de sites web, applications mobiles et logiciels métiers adaptés aux besoins des entreprises." },
  { id: "expertise-cybersecurite", icon: ShieldCheck, number: "02", title: "Cybersécurité", text: "Audit, protection des données, sécurisation des systèmes et accompagnement aux bonnes pratiques." },
  { id: "expertise-reseaux", icon: Network, number: "03", title: "Réseaux & Télécommunications", text: "Conception, installation et maintenance de réseaux informatiques, infrastructures et solutions télécoms." },
  { id: "expertise-energie", icon: Zap, number: "04", title: "Énergie & Électricité", text: "Installations électriques de bâtiment, solutions solaires photovoltaïques et systèmes d'alimentation de secours." },
  { id: "expertise-maintenance", icon: Wrench, number: "05", title: "Maintenance & Assistance informatique", text: "Diagnostic, entretien et réparation des équipements, installation de logiciels et assistance technique." },
  { id: "expertise-deblocage", icon: Smartphone, number: "06", title: "Déblocage, dépannage & reprogrammation", text: "Prise en charge des téléphones et ordinateurs bloqués, lents ou défaillants, avec attention portée à la sécurité et à la préservation des données." },
  { id: "expertise-formation", icon: GraduationCap, number: "07", title: "Formation & Conseil numérique", text: "Formation aux outils informatiques, sensibilisation à la cybersécurité et accompagnement à la transformation numérique." }
];

const expertiseDetails = {
  "expertise-developpement": {
    slug: "developpement-informatique",
    intro: "Nous analysons vos besoins pour concevoir et développer des sites web, applications mobiles et logiciels métiers adaptés à votre organisation. De la première idée à la mise en service, nous privilégions des solutions fiables, accessibles et simples à utiliser.",
    offers: ["Sites web institutionnels, vitrines et plateformes interactives", "Applications web de gestion, réservation et mise en relation", "Applications mobiles Android, iOS et Progressive Web Apps (PWA)", "Logiciels métiers pour le commerce, les écoles et les organisations", "Bases de données, authentification, API et intégrations", "Maintenance corrective, évolutive et optimisation"],
    sections: [
      { title: "Développement de sites web", description: "Construire une présence en ligne professionnelle et offrir à vos visiteurs une expérience claire sur ordinateur comme sur téléphone.", items: ["Sites web institutionnels et professionnels", "Sites vitrines et plateformes interactives", "Boutiques en ligne et solutions e-commerce", "Refonte et modernisation de sites existants"] },
      { title: "Développement d’applications web", description: "Créer des outils accessibles depuis un navigateur pour organiser, suivre et simplifier les opérations de votre activité.", items: ["Applications de gestion d’activité", "Plateformes de réservation et de mise en relation", "Espaces clients, membres et tableaux de bord", "Applications métier adaptées à vos processus"] },
      { title: "Développement d’applications mobiles", description: "Mettre vos services à portée de main grâce à des applications pensées pour les usages mobiles.", items: ["Applications Android et iOS", "Applications multiplateformes", "Applications connectées à des bases de données", "Applications web progressives (PWA), installables sur téléphone"] },
      { title: "Développement de logiciels métiers", description: "Adapter le numérique aux réalités de votre organisation avec des outils dédiés à vos opérations quotidiennes.", items: ["Gestion commerciale et suivi des ventes", "Gestion scolaire et administrative", "Gestion des stocks et des clients", "Automatisation de tâches et de processus"] },
      { title: "Bases de données et intégration", description: "Structurer les données et connecter les différents services nécessaires au fonctionnement de votre solution.", items: ["Conception et organisation de bases de données", "Authentification et gestion des utilisateurs", "Connexion à des API et services externes", "Synchronisation et sauvegarde des données"] },
      { title: "Maintenance et évolution", description: "Faire vivre votre solution après son lancement et l’adapter à l’évolution de vos besoins.", items: ["Correction des anomalies", "Amélioration des performances", "Ajout de nouvelles fonctionnalités", "Mises à jour et suivi technique"] }
    ],
    approach: ["Comprendre vos besoins et vos objectifs", "Étudier la solution et définir son fonctionnement", "Développer, tester et améliorer", "Mettre en service et accompagner la prise en main", "Assurer le suivi et la maintenance"],
    outcome: "Des solutions numériques conçues pour simplifier votre travail, améliorer votre organisation, renforcer votre présence en ligne et accompagner le développement de votre activité."
  },
  "expertise-cybersecurite": {
    slug: "cybersecurite",
    intro: "Nous vous accompagnons dans l'identification des risques et la protection de vos appareils, comptes, données et infrastructures numériques.",
    offers: ["Diagnostic et audit de sécurité", "Sécurisation des ordinateurs et réseaux", "Protection des comptes et des données", "Sensibilisation et bonnes pratiques de cybersécurité"],
    outcome: "Une meilleure maîtrise des risques et des pratiques plus sûres au quotidien."
  },
  "expertise-reseaux": {
    slug: "reseaux-telecommunications",
    intro: "Nous étudions, installons et entretenons des infrastructures réseau fiables pour faciliter les échanges et la continuité de vos activités.",
    offers: ["Installation et configuration de réseaux locaux", "Déploiement Wi-Fi et couverture sans fil", "Configuration de routeurs et équipements réseau", "Diagnostic, optimisation et maintenance réseau"],
    outcome: "Une infrastructure mieux organisée, stable et adaptée à vos usages."
  },
  "expertise-energie": {
    slug: "energie-electricite",
    intro: "Nous proposons un accompagnement technique pour les installations électriques de bâtiment et les solutions d'énergie solaire.",
    offers: ["Installations et rénovations électriques", "Étude des besoins énergétiques", "Solutions solaires photovoltaïques", "Alimentation de secours et maintenance"],
    outcome: "Des installations pensées pour la sécurité, l'efficacité et la maîtrise de l'énergie."
  },
  "expertise-maintenance": {
    slug: "maintenance-assistance-informatique",
    intro: "Nous assurons le diagnostic, l'entretien et le dépannage des équipements informatiques et téléphoniques.",
    offers: ["Diagnostic matériel et logiciel", "Maintenance et optimisation des ordinateurs", "Installation et configuration de logiciels", "Dépannage et assistance aux utilisateurs"],
    outcome: "Des équipements entretenus, des incidents mieux maîtrisés et moins d'interruptions."
  },
  "expertise-deblocage": {
    slug: "deblocage-depannage-reprogrammation",
    intro: "Un téléphone ou un ordinateur bloqué, lent ou défaillant peut rapidement perturber votre quotidien. Nous réalisons un diagnostic, identifions l’origine du problème et intervenons avec méthode, en privilégiant les procédures autorisées et la protection de vos données.",
    offers: ["Déblocage de téléphones : réseau, code ou compte, avec vérification des droits et recours aux procédures officielles", "Reprogrammation, mise à jour et réinstallation de systèmes adaptés à l’appareil", "Dépannage matériel et logiciel sur PC, ordinateurs portables et téléphones mobiles", "Récupération et sauvegarde des données lorsque l’état de l’appareil le permet", "Diagnostic préalable et explication des risques avant toute opération pouvant effacer des données"],
    outcome: "Des appareils remis en service dans la mesure du possible, avec une intervention expliquée et une attention particulière portée à l’intégrité de vos données."
  },
  "expertise-formation": {
    slug: "formation-conseil-numerique",
    intro: "Nous aidons les particuliers, équipes et organisations à développer leurs compétences et à mieux utiliser les outils numériques.",
    offers: ["Initiation et perfectionnement informatique", "Formation aux outils bureautiques et numériques", "Sensibilisation à la cybersécurité", "Conseil et accompagnement à la transformation numérique"],
    outcome: "Des utilisateurs plus autonomes et des compétences adaptées aux besoins réels."
  }
};


const solutions = [
  { name: "XPoint Go", tag: "Services numériques", text: "Un écosystème de services conçu pour simplifier les usages du quotidien.", icon: Smartphone, tone: "gold" },
  { name: "XPoint Secure", tag: "Sécurité numérique", text: "Une approche dédiée à la protection et à la confiance dans le monde numérique.", icon: ShieldCheck, tone: "blue" },
  { name: "XPoint Energy", tag: "Énergie durable", text: "Des pistes technologiques pour des installations plus efficaces et responsables.", icon: Zap, tone: "green" },
  { name: "Lhou AI", tag: "Intelligence artificielle", text: "Un assistant intelligent pour les conversations, la rédaction, la traduction, la recherche et l’automatisation, avec relais vers un opérateur humain lorsque nécessaire.", icon: Globe2, tone: "violet" }
];

const projects = [
  { name: "WELI", category: "Application de gestion", text: "Une application mobile-first pour aider les petits professionnels à gérer leur activité.", video: "/hero_baniere/Laptop_disassembling_and_reassem%E2%80%A6_0ade55cf.mp4" },
  { name: "IVOIREPARK", category: "Mobilité & stationnement", text: "Une plateforme pour localiser et gérer des espaces de stationnement à Bouaké.", video: "/hero_baniere/bouclier_24mo.mp4" },
  { name: "BricHub", category: "Mise en relation", text: "Un projet de marché numérique pour découvrir les artisans et leurs services à Bouaké.", video: "/hero_baniere/dreamina-2026-12-31-6212-Create%20a%20premium%2C%20ultra-realistic%203D%20cin.mp4" }
];


const helpArticles = [
  { id: "iphone-reseau", category: "Téléphonie", device: "iPhone", issue: "Problème de réseau mobile", title: "Mon iPhone ne capte plus le réseau", summary: "Vérifier le mode Avion, la couverture, la carte SIM et les réglages opérateur.", time: "5 à 10 min", steps: ["Vérifiez que le mode Avion est désactivé, puis activez-le pendant 10 secondes avant de le désactiver.", "Redémarrez l’iPhone et vérifiez si le nom de votre opérateur apparaît.", "Retirez puis remettez la carte SIM si votre modèle en possède une. Vérifiez aussi la SIM dans un autre téléphone si possible.", "Ouvrez Réglages > Général > Informations et attendez quelques secondes pour voir si une mise à jour des réglages opérateur est proposée.", "Si le problème continue, contactez votre opérateur pour vérifier la ligne, la SIM et la couverture réseau."] },
  { id: "android-wifi", category: "Téléphonie", device: "Android", issue: "Wi-Fi ne fonctionne pas", title: "Mon téléphone Android ne se connecte pas au Wi-Fi", summary: "Contrôler le réseau, oublier le point d’accès et refaire la connexion.", time: "5 min", steps: ["Vérifiez que le Wi-Fi est activé et que le mode Avion est désactivé.", "Redémarrez le téléphone et la box ou le routeur Wi-Fi.", "Dans les paramètres Wi-Fi, sélectionnez le réseau puis choisissez Oublier. Reconnectez-vous avec le mot de passe.", "Testez un autre réseau Wi-Fi pour savoir si le problème vient du téléphone ou du routeur.", "Si aucun réseau ne fonctionne, demandez un diagnostic technique avant toute réinitialisation."] },
  { id: "pc-lent", category: "Informatique", device: "Ordinateur Windows", issue: "Ordinateur lent", title: "Mon ordinateur Windows est devenu lent", summary: "Identifier les applications qui ralentissent le démarrage et vérifier l’espace disque.", time: "10 min", steps: ["Redémarrez l’ordinateur et fermez les applications inutilisées.", "Ouvrez le Gestionnaire des tâches avec Ctrl + Maj + Échap et repérez les applications qui consomment beaucoup de ressources.", "Vérifiez l’espace libre du disque dans Explorateur de fichiers > Ce PC.", "Désinstallez uniquement les logiciels que vous reconnaissez et n’utilisez plus.", "Si les lenteurs persistent, faites réaliser un diagnostic avant de supprimer des fichiers système."] },
  { id: "wifi-maison", category: "Réseaux", device: "Routeur / Box", issue: "Connexion Internet absente", title: "Je n’ai plus de connexion Internet", summary: "Distinguer une panne opérateur d’un problème de routeur ou de configuration.", time: "5 à 10 min", steps: ["Vérifiez les voyants du routeur et assurez-vous que les câbles sont correctement branchés.", "Éteignez le routeur pendant 30 secondes, puis rallumez-le.", "Testez la connexion avec un autre appareil.", "Si tous les appareils sont touchés, contactez votre fournisseur d’accès pour vérifier une éventuelle panne.", "Ne réinitialisez pas le routeur aux paramètres d’usine sans avoir les identifiants de configuration."] },
  { id: "compte-securite", category: "Cybersécurité", device: "Téléphone / Ordinateur", issue: "Compte suspect ou piraté", title: "Je pense que mon compte a été compromis", summary: "Sécuriser le compte depuis un appareil fiable et vérifier les accès.", time: "Urgent", steps: ["Depuis un appareil de confiance, changez immédiatement le mot de passe du compte concerné.", "Activez la validation en deux étapes si elle est disponible.", "Déconnectez les sessions et appareils inconnus dans les paramètres de sécurité.", "Vérifiez l’adresse e-mail et le numéro de récupération associés au compte.", "Si vous avez perdu l’accès ou constaté une fraude, contactez le fournisseur du service et notre équipe pour être accompagné."] }
];

const heroVideos = [
  {
    src: "/hero_baniere/Laptop_disassembling_and_reassem%E2%80%A6_0ade55cf.mp4",
    title: "Informatique & matériel",
    description: "Des technologies conçues avec précision."
  },
  {
    src: "/hero_baniere/bouclier_24mo.mp4",
    title: "Cybersécurité",
    description: "Protéger les systèmes et les données."
  },
  {
    src: "/hero_baniere/dreamina-2026-12-31-6212-Create%20a%20premium%2C%20ultra-realistic%203D%20cin.mp4",
    title: "Téléphonie & mobilité",
    description: "Des usages mobiles au cœur du quotidien."
  }
];

function HeroShowcase() {
  const [activeVideo, setActiveVideo] = useState(0);
  const currentVideo = heroVideos[activeVideo];

  const showNextVideo = () => {
    setActiveVideo(index => (index + 1) % heroVideos.length);
  };

  return <div className="hero-showcase" aria-label="Animations des expertises XPointFusion">
    <div className="hero-video-frame">
      <video
        key={currentVideo.src}
        className="hero-video"
        src={currentVideo.src}
        autoPlay
        muted
        playsInline
        preload="metadata"
        onEnded={showNextVideo}
        onError={showNextVideo}
        aria-label={currentVideo.title}
      />
      <div className="hero-video-shade" />
      <div className="hero-video-label">
        <span>EXPERTISE XPOINTFUSION</span>
        <strong>{currentVideo.title}</strong>
        <p>{currentVideo.description}</p>
      </div>
      <div className="hero-video-controls" aria-label="Choisir une animation">
        {heroVideos.map((video, index) => <button
          key={video.src}
          type="button"
          className={activeVideo === index ? "hero-video-dot active" : "hero-video-dot"}
          onClick={() => setActiveVideo(index)}
          aria-label={`Afficher : ${video.title}`}
          aria-pressed={activeVideo === index}
        />)}
      </div>
      <span className="hero-video-count">0{activeVideo + 1} / 03</span>
    </div>
  </div>;
}

function ProjectVideoCard({ project, index, onPlay }) {
  return <article className="project-video-card">
    <button type="button" className="project-video-preview" onClick={() => onPlay(project)} aria-label={`Lire la vidéo du projet ${project.name}`}>
      <video src={project.video} muted loop autoPlay playsInline preload="metadata" />
      <span className="project-play"><span>▶</span></span>
      <span className="project-video-number">0{index + 1}</span>
    </button>
    <div className="project-video-info">
      <p>{project.category}</p>
      <h3>{project.name}</h3>
      <span>{project.text}</span>
      <button type="button" className="project-watch" onClick={() => onPlay(project)}>Voir la vidéo <ArrowUpRight size={15} /></button>
    </div>
  </article>;
}

function Brand() {
  return <a className="brand" href="/" aria-label="XPointFusion.org, accueil">
    <img className="brand-logo" src="/Logo%20Xpointfusion.org%20et%20slogan%20technologique.png" alt="XPointFusion.org — Technologie, innovation et impact" />
  </a>;
}

function HomeApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuToggleRef = useRef(null);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [assistanceOpen, setAssistanceOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [lhoAiOpen, setLhoAiOpen] = useState(false);
  const [helpQuery, setHelpQuery] = useState("");
  const [helpCategory, setHelpCategory] = useState("Tous");
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [activeProjectVideo, setActiveProjectVideo] = useState(null);
  const closeMenu = () => { setMenuOpen(false); setExpertiseOpen(false); setSolutionsOpen(false); setAssistanceOpen(false); setAboutOpen(false); };
  useEffect(() => {
    const handleOutsidePointer = event => {
      const clickedInsideNav = navRef.current?.contains(event.target);
      const clickedToggle = menuToggleRef.current?.contains(event.target);
      if (!clickedInsideNav && !clickedToggle) closeMenu();
    };
    const handleEscape = event => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);
  const toggleDropdown = name => {
    const nextOpen = !({ expertise: expertiseOpen, solutions: solutionsOpen, assistance: assistanceOpen, about: aboutOpen }[name]);
    setExpertiseOpen(name === "expertise" && nextOpen);
    setSolutionsOpen(name === "solutions" && nextOpen);
    setAssistanceOpen(name === "assistance" && nextOpen);
    setAboutOpen(name === "about" && nextOpen);
  };
  const toggleMobileMenu = () => {
    if (menuOpen) closeMenu();
    else setMenuOpen(true);
  };
  const openHelpCategory = category => { setHelpCategory(category); setSelectedGuide(null); closeMenu(); document.getElementById("assistance")?.scrollIntoView({ behavior: "smooth" }); };
  const nav = [["Réalisations", "#realisations"], ["À propos", "#apropos"]];
  return <div>
    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <button ref={menuToggleRef} type="button" className="menu-toggle" onClick={toggleMobileMenu} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}>{menuOpen ? <X /> : <Menu />}</button>
        <nav ref={navRef} id="main-navigation" className={menuOpen ? "nav nav-open" : "nav"}>
          <a className="nav-home" href="/#accueil" onClick={closeMenu}>Accueil</a>
          <div className={expertiseOpen ? "nav-dropdown nav-dropdown-open" : "nav-dropdown"}>
            <button type="button" className="nav-dropdown-trigger" aria-expanded={expertiseOpen} aria-controls="expertises-submenu" onClick={() => toggleDropdown("expertise")}>
              Expertises <ChevronDown size={15} className="nav-chevron" />
            </button>
            <div className="nav-dropdown-menu" id="expertises-submenu">
              {services.map(service => <a key={service.number} href={`/expertises/${expertiseDetails[service.id].slug}`} onClick={closeMenu}>{service.title}</a>)}
            </div>
          </div>
          <div className={solutionsOpen ? "nav-dropdown nav-dropdown-open nav-solutions-dropdown" : "nav-dropdown nav-solutions-dropdown"}>
            <button type="button" className="nav-dropdown-trigger" aria-expanded={solutionsOpen} aria-controls="solutions-submenu" onClick={() => toggleDropdown("solutions")}>
              Solutions <ChevronDown size={15} className="nav-chevron" />
            </button>
            <div className="nav-dropdown-menu solutions-submenu" id="solutions-submenu">
              {solutions.map(({ name, tag, text, icon: Icon }) => <a className="solution-nav-item" key={name} href="#solutions" onClick={closeMenu}>
                <span className="solution-nav-icon"><Icon size={19} /></span>
                <span><strong>{name}</strong><small>{tag} · {text}</small></span>
                <ArrowUpRight size={14} className="solution-nav-arrow" />
              </a>)}
            </div>
          </div>
          <div className={assistanceOpen ? "nav-dropdown nav-dropdown-open nav-assistance-dropdown" : "nav-dropdown nav-assistance-dropdown"}>
            <button type="button" className="nav-dropdown-trigger" aria-expanded={assistanceOpen} aria-controls="assistance-submenu" onClick={() => toggleDropdown("assistance")}>
              Assistance <ChevronDown size={15} className="nav-chevron" />
            </button>
            <div className="nav-dropdown-menu assistance-submenu" id="assistance-submenu">
              <a className="assistance-nav-item" href="/centre-aide" onClick={closeMenu}><span className="assistance-nav-icon"><BookOpen size={18} /></span><span><strong>Centre d’aide</strong><small>Guides, catégories et solutions pratiques</small></span><ArrowUpRight size={14} /></a>
              <button className="assistance-nav-item" type="button" onClick={() => { closeMenu(); setSupportModalOpen(true); }}><span className="assistance-nav-icon"><LifeBuoy size={18} /></span><span><strong>Contacter le support</strong><small>Coordonnées et contact direct</small></span><ArrowUpRight size={14} /></button>
              <button className="assistance-nav-item" type="button" onClick={() => { closeMenu(); setLhoAiOpen(true); }}><span className="assistance-nav-icon lho-ai-nav-icon"><Globe2 size={18} /></span><span><strong>Lhou AI</strong><small>Ouvrir une conversation avec l’assistant</small></span><ArrowUpRight size={14} /></button>
            </div>
          </div>
          <div className={aboutOpen ? "nav-dropdown nav-dropdown-open nav-about-dropdown" : "nav-dropdown nav-about-dropdown"}>
            <button type="button" className="nav-dropdown-trigger" aria-expanded={aboutOpen} aria-controls="about-submenu" onClick={() => toggleDropdown("about")}>
              À propos <ChevronDown size={15} className="nav-chevron" />
            </button>
            <div className="nav-dropdown-menu" id="about-submenu">
              <a href="/comment-ca-marche" onClick={closeMenu}>Comment ça marche</a>
              <a href="/pour-qui" onClick={closeMenu}>Pour qui</a>
              <a href="/pourquoi-nous" onClick={closeMenu}>Pourquoi nous</a>
              <a href="/avis" onClick={closeMenu}>Avis</a>
            </div>
          </div>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Demander un devis <ArrowUpRight size={16} /></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="accueil">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span /> TECHNOLOGIE · INNOVATION · IMPACT</div>
            <h1>Votre partenaire<br /><em>technologique</em><br />pour aller plus loin.</h1>
            <p className="hero-lead">Nous imaginons et réalisons des solutions numériques et techniques qui répondent aux défis des entreprises, des organisations et des communautés.</p>
            <div className="hero-actions">
              <a className="btn btn-dark" href="#expertises">Découvrir nos expertises <ArrowRight size={17} /></a>
              <a className="text-link" href="#contact">Échanger avec notre équipe <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-note"><span className="note-line" /> Des idées concrètes. Des solutions utiles. Un impact durable.</div>
          </div>
          <HeroShowcase />
        </div>
        <div className="container hero-bottom"><span>Basés en Côte d’Ivoire</span><span className="bottom-line" /><span>Ouverts sur le monde</span></div>
      </section>

      <section className="proof-stats" aria-label="XPointFusion en chiffres">
        <div className="container proof-stats-grid">
          <article className="proof-stat"><strong>10 000<span>+</span></strong><p>visiteurs</p></article>
          <article className="proof-stat"><strong>300<span>+</span></strong><p>prestations réalisées</p></article>
          <article className="proof-stat"><strong>07</strong><p>domaines d’expertise</p></article>
          <article className="proof-stat proof-stat-message"><strong>À vos côtés</strong><p>en Côte d’Ivoire et au-delà</p></article>
        </div>
      </section>

      <section className="intro section-pad">
        <div className="container intro-grid">
          <p className="section-kicker">01 — NOTRE APPROCHE</p>
          <div><h2>La technologie doit<br /><em>servir le progrès.</em></h2><p className="intro-text">XPointFusion rassemble des compétences en informatique, développement, sécurité, réseaux et solutions techniques. Notre approche : comprendre vos besoins, concevoir avec méthode et avancer avec vous.</p></div>
        </div>
      </section>

      <section className="services section-pad" id="expertises">
        <div className="container">
          <div className="section-heading"><div><p className="section-kicker">02 — NOS EXPERTISES</p><h2>Des compétences<br /><em>qui se complètent.</em></h2></div><p>Un accompagnement transversal pour vos enjeux numériques et techniques.</p></div>
          <div className="service-grid">{services.map(({ id, icon: Icon, number, title, text }) => <article id={id} className="service-card" key={number}><div className="card-top"><span>{number}</span><Icon size={25} strokeWidth={1.5} /></div><h3>{title}</h3><p>{text}</p><a href={`/expertises/${expertiseDetails[id].slug}`} aria-label={`Découvrir ${title}`}><ArrowUpRight size={18} /></a></article>)}</div>
        </div>
      </section>

      <section className="solutions section-pad" id="solutions">
        <div className="container">
          <div className="section-heading"><div><p className="section-kicker">03 — NOS SOLUTIONS</p><h2>Des projets pensés<br /><em>pour demain.</em></h2></div><p>Des initiatives qui traduisent notre vision en expériences et outils concrets.</p></div>
          <div className="solution-grid">{solutions.map(({ name, tag, text, icon: Icon, tone }) => <article className={`solution-card ${tone}`} key={name}><div className="solution-icon"><Icon size={26} /></div><p className="solution-tag">{tag}</p><h3>{name}</h3><p>{text}</p><a href="#contact">En savoir plus <ArrowUpRight size={16} /></a></article>)}</div>
        </div>
      </section>


      

      {supportModalOpen && <div className="support-contact-modal" role="dialog" aria-modal="true" aria-labelledby="support-modal-title" onClick={() => setSupportModalOpen(false)}>
        <div className="support-contact-content" onClick={event => event.stopPropagation()}>
          <button type="button" className="support-modal-close" onClick={() => setSupportModalOpen(false)} aria-label="Fermer">×</button>
          <span className="support-modal-icon"><LifeBuoy size={26} /></span>
          <p className="section-kicker">ASSISTANCE XPOINTFUSION</p>
          <h3 id="support-modal-title">Contacter le support</h3>
          <p>Décrivez votre difficulté par e-mail. Précisez votre appareil, le problème rencontré et les manipulations déjà effectuées.</p>
          <a className="btn btn-gold" href="mailto:xpointfusion.lhd@gmail.com?subject=Demande%20d%E2%80%99assistance%20XPointFusion"><Mail size={17} /> xpointfusion.lhd@gmail.com</a>
          <span className="support-modal-location"><MapPin size={16} /> Côte d’Ivoire</span>
        </div>
      </div>}
      {lhoAiOpen && <LhoAI onClose={() => setLhoAiOpen(false)} />}
      <section className="projects section-pad" id="realisations">
        <div className="container">
          <div className="section-heading"><div><p className="section-kicker">05 — PROJETS</p><h2>Des idées en<br /><em>construction.</em></h2></div><p>Quelques initiatives de notre univers. Chaque projet évolue selon ses objectifs et son calendrier.</p></div>
          <div className="project-video-grid">{projects.map((project, i) => <ProjectVideoCard key={project.name} project={project} index={i} onPlay={setActiveProjectVideo} />)}</div>
          {activeProjectVideo && <div className="project-video-modal" role="dialog" aria-modal="true" aria-label={`Vidéo du projet ${activeProjectVideo.name}`} onClick={() => setActiveProjectVideo(null)}>
            <div className="project-video-modal-content" onClick={event => event.stopPropagation()}>
              <button type="button" className="project-video-close" onClick={() => setActiveProjectVideo(null)} aria-label="Fermer la vidéo">×</button>
              <p className="solution-tag">{activeProjectVideo.category}</p>
              <h3>{activeProjectVideo.name}</h3>
              <video src={activeProjectVideo.video} controls autoPlay playsInline />
              <p>{activeProjectVideo.text}</p>
            </div>
          </div>}
        </div>
      </section>

      <section className="about section-pad" id="apropos">
        <div className="container about-grid"><div><p className="section-kicker">06 — À PROPOS</p><h2>Une vision locale.<br /><em>Une ambition ouverte.</em></h2></div><div><p className="about-text">Nous croyons à une technologie accessible, utile et conçue pour répondre aux réalités du terrain. Depuis la Côte d’Ivoire, XPointFusion développe une vision tournée vers la collaboration, la fiabilité et l’innovation.</p></div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="container contact-panel"><div><p className="section-kicker">07 — CONTACT</p><h2>Un projet en tête ?<br /><em>Construisons-le.</em></h2><p>Parlez-nous de votre besoin. Nous vous répondrons pour étudier la meilleure manière d'avancer.</p></div><div className="contact-actions"><a className="btn btn-gold" href="mailto:xpointfusion.lhd@gmail.com?subject=Projet%20XPointFusion">Nous contacter <ArrowUpRight size={18} /></a><a className="contact-email" href="mailto:xpointfusion.lhd@gmail.com"><Mail size={17} /> xpointfusion.lhd@gmail.com</a><span className="contact-location"><MapPin size={17} /> Côte d’Ivoire</span></div></div>
      </section>
    </main>

    <footer className="footer"><div className="container footer-main"><Brand /><p>Technologie, innovation<br />et impact.</p><div className="footer-links">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href="#contact">Contact</a></div><a className="footer-top" href="#accueil">Retour en haut ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} XPointFusion.org. Tous droits réservés.</span><span>Conçu avec vision et exigence.</span></div></footer>
  </div>;
}


function ExpertisePage({ service }) {
  const detail = expertiseDetails[service.id];
  const Icon = service.icon;
  return <div>
    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <a className="nav-contact" href="/#contact">Parlons de votre projet <ArrowUpRight size={16} /></a>
      </div>
    </header>
    <main>
      <section className={`expertise-hero ${service.id === "expertise-developpement" ? "has-development-hero-section" : service.id === "expertise-cybersecurite" ? "has-cyber-hero-section" : service.id === "expertise-reseaux" ? "has-network-hero-section" : service.id === "expertise-energie" ? "has-energy-hero-section" : service.id === "expertise-maintenance" ? "has-maintenance-hero-section" : service.id === "expertise-formation" ? "has-formation-hero-section" : ""}`}>
        {service.id === "expertise-cybersecurite" && <div className="expertise-cyber-overlay" aria-hidden="true" />}
        <div className="container">
          <div className={`expertise-detail-grid ${service.id === "expertise-developpement" ? "has-development-hero" : ""}`}>
            <div>
              <h1>{service.title}</h1>
              <p className="expertise-intro">{detail.intro}</p>
              <a className="btn btn-dark" href="/#contact">Discuter de votre besoin <ArrowRight size={17} /></a>
            </div>
            {service.id !== "expertise-developpement" && service.id !== "expertise-cybersecurite" && service.id !== "expertise-energie" && service.id !== "expertise-maintenance" && service.id !== "expertise-formation" && <div className="expertise-detail-visual" role="img"><Icon size={76} strokeWidth={1.2} /><span>{service.number}</span></div>}
          </div>
        </div>
      </section>
      <section className="section-pad expertise-offer">
        <div className="container">
          <p className="section-kicker">CE QUE NOUS PROPOSONS</p>
          <h2>Un accompagnement<br /><em>adapté à vos besoins.</em></h2>
          {detail.sections ? <div className="expertise-service-sections">
            {detail.sections.map((section, index) => <article className="expertise-service-block" key={section.title}>
              <div className="expertise-service-heading"><span>0{index + 1}</span><div><h3>{section.title}</h3><p>{section.description}</p></div></div>
              <ul>{section.items.map(item => <li key={item}><CheckCircle2 size={16} />{item}</li>)}</ul>
            </article>)}
          </div> : <div className="expertise-offer-grid">
            {detail.offers.map((offer, index) => <div className="expertise-offer-item" key={offer}><span>0{index + 1}</span><p>{offer}</p><ArrowUpRight size={17} /></div>)}
          </div>}
          {detail.approach && <div className="expertise-approach">
            <p className="section-kicker">NOTRE MÉTHODE</p><h2>De votre idée<br /><em>à une solution concrète.</em></h2>
            <div className="expertise-approach-grid">{detail.approach.map((step, index) => <div key={step}><span>0{index + 1}</span><p>{step}</p></div>)}</div>
          </div>}
          <div className="expertise-outcome"><p className="section-kicker">LE RÉSULTAT ATTENDU</p><h3>{detail.outcome}</h3></div>
          <div style={{marginTop:36}}><a className="btn btn-gold" href="/#contact">Parlons de votre projet <ArrowUpRight size={17} /></a></div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="container footer-bottom"><span>© {new Date().getFullYear()} XPointFusion.org. Tous droits réservés.</span><a href="/">Accueil XPointFusion.org</a></div></footer>
  </div>;
}



const aboutPages = {
  "/comment-ca-marche": {
    number: "01", label: "NOTRE FONCTIONNEMENT", title: "Comment ça marche ?", lead: "Un processus clair, de votre besoin à une solution opérationnelle.",
    intro: "Chaque collaboration commence par l’écoute et la compréhension de votre réalité. Nous avançons par étapes, avec des échanges simples et des décisions expliquées.",
    steps: [
      ["Écoute et compréhension", "Vous nous présentez votre besoin, vos objectifs, vos contraintes et le résultat attendu."],
      ["Analyse et proposition", "Nous étudions le contexte et vous proposons une approche, les moyens nécessaires et les prochaines étapes."],
      ["Conception et réalisation", "Nous développons ou déployons la solution en privilégiant la qualité, la sécurité et l’utilité."],
      ["Tests et mise en service", "Nous vérifions le fonctionnement, corrigeons les points nécessaires et préparons la mise en service."],
      ["Suivi et accompagnement", "Après la livraison, nous pouvons vous accompagner pour la prise en main, la maintenance et les évolutions."]
    ],
    closing: "Vous avez un besoin précis ? Présentez-le-nous pour définir ensemble la première étape."
  },
  "/pour-qui": {
    number: "02", label: "NOS PUBLICS", title: "Pour qui travaillons-nous ?", lead: "Des solutions adaptées aux réalités des particuliers et des organisations.",
    intro: "XPointFusion accompagne celles et ceux qui souhaitent utiliser la technologie pour mieux travailler, communiquer, protéger leurs activités ou développer leurs projets.",
    groups: [
      ["Particuliers", "Assistance informatique et téléphonique, conseil, installation, dépannage et accompagnement numérique."],
      ["Entrepreneurs et commerçants", "Outils de gestion, présence en ligne, automatisation et solutions adaptées aux opérations quotidiennes."],
      ["Entreprises et professionnels", "Développement, cybersécurité, réseaux, maintenance et accompagnement technique."],
      ["Écoles et centres de formation", "Solutions numériques, outils de gestion, équipements et formation aux usages informatiques."],
      ["Associations et organisations", "Outils collaboratifs, plateformes, structuration numérique et accompagnement de projets."]
    ],
    closing: "Votre activité ne figure pas dans cette liste ? Décrivez-nous votre contexte : nous étudierons votre besoin."
  },
  "/pourquoi-nous": {
    number: "03", label: "NOS ENGAGEMENTS", title: "Pourquoi choisir XPointFusion ?", lead: "Une approche pragmatique : comprendre avant de proposer, construire avec méthode et accompagner dans la durée.",
    intro: "Nous considérons qu’une bonne solution ne se limite pas à la technologie utilisée. Elle doit répondre à un besoin réel, être compréhensible, fiable et adaptée aux moyens disponibles.",
    values: [
      ["Compréhension du terrain", "Nous prenons en compte vos usages, votre environnement et vos contraintes avant de définir une solution."],
      ["Compétences complémentaires", "Informatique, développement, cybersécurité, réseaux et énergie : plusieurs domaines techniques peuvent être abordés de manière cohérente."],
      ["Clarté des échanges", "Nous expliquons les options, les limites et les étapes afin que vous puissiez prendre des décisions éclairées."],
      ["Sécurité et fiabilité", "La protection des données, la qualité d’exécution et la continuité de service font partie de notre démarche."],
      ["Accompagnement évolutif", "Nous privilégions des solutions qui peuvent être suivies, entretenues et améliorées selon l’évolution de vos besoins."]
    ],
    closing: "Parlons de votre objectif et déterminons une approche adaptée à votre situation."
  },
  "/avis": {
    number: "04", label: "RETOURS D’EXPÉRIENCE", title: "Les avis de nos clients", lead: "La confiance se construit par la qualité du travail et l’expérience vécue.",
    intro: "Nous accordons de l’importance aux retours des personnes et organisations que nous accompagnons. Ils nous aident à améliorer nos services et à mieux répondre aux besoins.",
    values: [
      ["Votre expérience compte", "Après une prestation, vous pouvez nous faire part de votre appréciation, des points utiles et des améliorations souhaitées."],
      ["Des retours authentiques", "Les témoignages publiés doivent provenir de personnes ayant réellement bénéficié d’un service ou collaboré avec XPointFusion."],
      ["Une amélioration continue", "Vos remarques nous aident à renforcer notre méthode, notre communication et la qualité de nos interventions."]
    ],
    closing: "Vous avez déjà travaillé avec XPointFusion ? Envoyez votre retour à xpointfusion.lhd@gmail.com."
  }
};

function AboutInfoPage({ page }) {
  const data = aboutPages[page];
  const cards = data.steps || data.groups || data.values;
  return <div className="about-info-page">
    <header className="header"><div className="container nav-wrap"><Brand /><nav className="nav about-info-nav"><a className="nav-home" href="/">Accueil</a><a className="nav-contact" href="/#contact">Parler de votre projet <ArrowUpRight size={16}/></a></nav></div></header>
    <main>
      <div className="container help-page-breadcrumb"><a href="/">Accueil</a><ChevronRight size={14}/><a href="/">À propos</a><ChevronRight size={14}/><span>{data.title}</span></div>
      <section className="about-info-hero"><div className="container"><p className="section-kicker">{data.number} — {data.label}</p><h1>{data.title}</h1><p className="about-info-lead">{data.lead}</p></div></section>
      <section className="section-pad about-info-content"><div className="container">
        <p className="about-info-intro">{data.intro}</p>
        <div className="about-info-grid">{cards.map(([title, description], index) => <article className="about-info-card" key={title}><span>{String(index+1).padStart(2,"0")}</span><h2>{title}</h2><p>{description}</p></article>)}</div>
        {page === "/avis" && <div className="about-info-note"><strong>Transparence</strong><p>Cette page ne présente pas de témoignages fictifs. Les avis seront ajoutés après réception et validation de retours clients réels.</p></div>}
        <div className="about-info-cta"><div><p className="section-kicker">XPOINTFUSION.ORG</p><h2>Construisons une solution utile.</h2><p>{data.closing}</p></div><a className="btn btn-gold" href="mailto:xpointfusion.lhd@gmail.com?subject=Contact%20XPointFusion">Nous contacter <ArrowUpRight size={17}/></a></div>
        <div className="about-info-pagination">{Object.entries(aboutPages).map(([path, item]) => <a className={path===page?"active":""} href={path} key={path}>{item.title}</a>)}</div>
      </div></section>
    </main>
    <footer className="footer"><div className="container footer-bottom"><span>© {new Date().getFullYear()} XPointFusion.org. Tous droits réservés.</span><a href="/">Retour à l’accueil</a></div></footer>
  </div>;
}

function HelpCenterPage() {
  const [helpQuery, setHelpQuery] = useState("");
  const [helpCategory, setHelpCategory] = useState("Tous");
  const [selectedGuide, setSelectedGuide] = useState(null);
  return <div className="help-page">
    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <nav className="nav help-page-nav">
          <a href="/" className="nav-home">Accueil</a>
          <a className="nav-contact" href="mailto:xpointfusion.lhd@gmail.com?subject=Demande%20d%E2%80%99assistance">Contacter le support <ArrowUpRight size={16} /></a>
        </nav>
      </div>
    </header>
    <main>
      <div className="container help-page-breadcrumb"><a href="/">Accueil</a><ChevronRight size={14}/><span>Centre d’aide</span></div>
      <section className="help section-pad help-page-content" id="assistance">
        <div className="container">
          <div className="section-heading"><div><p className="section-kicker">CENTRE D’ASSISTANCE</p><h2>Un problème ?<br /><em>Commençons par le résoudre.</em></h2></div><p>Recherchez votre appareil et votre problème. Consultez un guide étape par étape ou demandez l’aide de notre équipe.</p></div>
          <div className="help-search">
            <Search size={20} />
            <input value={helpQuery} onChange={e => setHelpQuery(e.target.value)} placeholder="Ex. : iPhone sans réseau, Wi-Fi, ordinateur lent…" aria-label="Rechercher un problème" />
          </div>
          <div className="help-category-grid">
            {[
              { name: "Informatique", description: "Windows, ordinateurs et logiciels", icon: Monitor },
              { name: "Téléphonie", description: "Android et iPhone", icon: Smartphone },
              { name: "Réseaux", title: "Réseaux & Internet", description: "Wi-Fi, routeurs et connexions", icon: Wifi },
              { name: "Cybersécurité", title: "Sécurité", description: "Comptes et bonnes pratiques", icon: ShieldCheck }
            ].map(({ name, title, description, icon: Icon }) => <button type="button" key={name} className={helpCategory === name ? "help-category-card active" : "help-category-card"} onClick={() => { setHelpCategory(helpCategory === name ? "Tous" : name); setSelectedGuide(null); }}>
              <span className="help-category-icon"><Icon size={25} /></span>
              <span className="help-category-copy"><strong>{title || name}</strong><small>{description}</small></span>
              <ArrowUpRight className="help-category-arrow" size={17} />
            </button>)}
          </div>
          <div className="help-results-heading">
            <strong>{helpCategory === "Tous" ? "Tous les guides" : `Guides : ${helpCategory === "Réseaux" ? "Réseaux & Internet" : helpCategory === "Cybersécurité" ? "Sécurité" : helpCategory}`}</strong>
            <button type="button" className="help-all-link" onClick={() => { setHelpCategory("Tous"); setSelectedGuide(null); }}>Afficher tous les sujets</button>
          </div>
          {selectedGuide ? <article className="guide-detail">
            <button className="guide-back" onClick={() => setSelectedGuide(null)}>← Retour aux solutions</button>
            <p className="solution-tag">{selectedGuide.category} · {selectedGuide.device}</p>
            <h3>{selectedGuide.title}</h3><p className="guide-summary">{selectedGuide.summary}</p>
            <p className="guide-time">Durée indicative : {selectedGuide.time}</p>
            <ol>{selectedGuide.steps.map((step, index) => <li key={index}><span>{index + 1}</span><p>{step}</p></li>)}</ol>
            <div className="guide-warning">Les menus peuvent varier selon le modèle et la version du système. Ne communiquez jamais votre code de déverrouillage, mot de passe ou code bancaire.</div>
            <a className="btn btn-dark" href={`mailto:xpointfusion.lhd@gmail.com?subject=${encodeURIComponent("Besoin d’assistance : " + selectedGuide.title)}&body=${encodeURIComponent("Bonjour XPointFusion,\\nJ’ai suivi votre guide mais le problème persiste. Merci de me contacter.")}`}>Le problème persiste ? Contacter un technicien <ArrowUpRight size={16} /></a>
          </article> : <div className="help-grid">
            {helpArticles.filter(article => (helpCategory === "Tous" || article.category === helpCategory) && (helpQuery.trim() === "" || [article.title, article.device, article.issue, article.summary, article.category].join(" ").toLowerCase().includes(helpQuery.toLowerCase()))).map(article => <button className="help-card" key={article.id} onClick={() => setSelectedGuide(article)}>
              <span className="help-card-icon">{article.category === "Téléphonie" ? <Smartphone /> : article.category === "Informatique" ? <Monitor /> : article.category === "Réseaux" ? <Wifi /> : <ShieldCheck />}</span>
              <span className="help-card-meta">{article.category} · {article.device}</span>
              <strong>{article.title}</strong><span className="help-card-summary">{article.summary}</span>
              <span className="help-card-link">Consulter le guide <ChevronRight size={16} /></span>
            </button>)}
            {helpArticles.filter(article => (helpCategory === "Tous" || article.category === helpCategory) && (helpQuery.trim() === "" || [article.title, article.device, article.issue, article.summary, article.category].join(" ").toLowerCase().includes(helpQuery.toLowerCase()))).length === 0 && <p className="help-empty">Aucun guide ne correspond à votre recherche. Décrivez-nous votre problème : notre équipe vous orientera.</p>}
          </div>}
          <div className="support-panel">
            <div className="support-icon"><LifeBuoy size={28} /></div><div><p className="solution-tag">ASSISTANCE PERSONNALISÉE</p><h3>Vous ne trouvez pas votre solution ?</h3><p>Expliquez votre problème, votre appareil et ce que vous avez déjà essayé. Nous étudierons votre demande et vous indiquerons la suite à donner.</p></div>
            <a className="btn btn-gold" href="mailto:xpointfusion.lhd@gmail.com?subject=Demande%20d%E2%80%99assistance%20technique">Demander de l’aide <Send size={16} /></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="container footer-bottom"><span>© {new Date().getFullYear()} XPointFusion.org. Tous droits réservés.</span><a href="/">Retour à l’accueil</a></div></footer>
  </div>;
}

function LhoAIFloating() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  return <>
    {!open && <button type="button" className="lho-floating-button" onClick={() => setOpen(true)} aria-label="Ouvrir Lhou AI">
      <Globe2 size={19} /><span>Lhou AI</span>
    </button>}
    {open && <LhoAI
      expanded={expanded}
      onExpand={() => setExpanded(true)}
      onClose={() => { setOpen(false); setExpanded(false); }}
    />}
  </>;
}

function App() {
  const currentPath = window.location.pathname.replace(/\/$/, "");
  const currentExpertise = services.find(service => currentPath === `/expertises/${expertiseDetails[service.id]?.slug}`);
  return <>
    {aboutPages[currentPath] ? <AboutInfoPage page={currentPath} /> : currentPath === "/centre-aide" ? <HelpCenterPage /> : currentExpertise ? <ExpertisePage service={currentExpertise} /> : <HomeApp />}
    <LhoAIFloating />
  </>;
}

export default App;