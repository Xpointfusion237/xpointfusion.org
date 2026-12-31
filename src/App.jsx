import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, ShieldCheck, Code2, Network,
  Zap, GraduationCap, Smartphone, Globe2, ChevronDown, Mail, MapPin
} from "lucide-react";

const services = [
  { icon: Code2, number: "01", title: "Développement numérique", text: "Conception de sites web, applications mobiles et logiciels adaptés aux besoins de votre activité." },
  { icon: ShieldCheck, number: "02", title: "Cybersécurité", text: "Accompagnement en sécurité informatique, protection des systèmes et bonnes pratiques numériques." },
  { icon: Network, number: "03", title: "Réseaux & télécommunications", text: "Installation, configuration et maintenance d'infrastructures réseau et télécoms." },
  { icon: Zap, number: "04", title: "Énergie & solutions techniques", text: "Solutions autour de l'électricité du bâtiment et des énergies renouvelables." }
];

const solutions = [
  { name: "XPoint Go", tag: "Services numériques", text: "Un écosystème de services conçu pour simplifier les usages du quotidien.", icon: Smartphone, tone: "gold" },
  { name: "XPoint Secure", tag: "Sécurité numérique", text: "Une approche dédiée à la protection et à la confiance dans le monde numérique.", icon: ShieldCheck, tone: "blue" },
  { name: "XPoint Energy", tag: "Énergie durable", text: "Des pistes technologiques pour des installations plus efficaces et responsables.", icon: Zap, tone: "green" }
];

const projects = [
  { name: "WELI", category: "Application de gestion", text: "Une application mobile-first pour aider les petits professionnels à gérer leur activité." },
  { name: "IVOIREPARK", category: "Mobilité & stationnement", text: "Une plateforme pour localiser et gérer des espaces de stationnement à Bouaké." },
  { name: "BricHub", category: "Mise en relation", text: "Un projet de marché numérique pour découvrir les artisans et leurs services à Bouaké." }
];

function Brand() {
  return <a className="brand" href="#accueil" aria-label="XPointFusion, accueil">
    <span className="brand-mark">X</span><span className="brand-name">PointFusion<span>.org</span></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["Expertises", "#expertises"], ["Solutions", "#solutions"], ["Réalisations", "#realisations"], ["À propos", "#apropos"]];
  return <div>
    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Parlons de votre projet <ArrowUpRight size={16} /></a>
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
          <div className="hero-visual" aria-label="Illustration abstraite de connexions technologiques">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-globe"><Globe2 strokeWidth={0.8} /></div>
            <div className="visual-cross">X</div>
            <div className="visual-caption"><span>01 / 04</span><b>Connecter les idées<br />aux possibilités.</b></div>
            <div className="visual-chip chip-one"><ShieldCheck size={17} /> Sécurité</div>
            <div className="visual-chip chip-two"><Network size={17} /> Connexion</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>Basés en Côte d’Ivoire</span><span className="bottom-line" /><span>Ouverts sur le monde</span></div>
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
          <div className="service-grid">{services.map(({ icon: Icon, number, title, text }) => <article className="service-card" key={number}><div className="card-top"><span>{number}</span><Icon size={25} strokeWidth={1.5} /></div><h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`En savoir plus sur ${title}`}><ArrowUpRight size={18} /></a></article>)}</div>
        </div>
      </section>

      <section className="solutions section-pad" id="solutions">
        <div className="container">
          <div className="section-heading"><div><p className="section-kicker">03 — NOS SOLUTIONS</p><h2>Des projets pensés<br /><em>pour demain.</em></h2></div><p>Des initiatives qui traduisent notre vision en expériences et outils concrets.</p></div>
          <div className="solution-grid">{solutions.map(({ name, tag, text, icon: Icon, tone }) => <article className={`solution-card ${tone}`} key={name}><div className="solution-icon"><Icon size={26} /></div><p className="solution-tag">{tag}</p><h3>{name}</h3><p>{text}</p><a href="#contact">En savoir plus <ArrowUpRight size={16} /></a></article>)}</div>
        </div>
      </section>

      <section className="projects section-pad" id="realisations">
        <div className="container">
          <div className="section-heading"><div><p className="section-kicker">04 — PROJETS</p><h2>Des idées en<br /><em>construction.</em></h2></div><p>Quelques initiatives de notre univers. Chaque projet évolue selon ses objectifs et son calendrier.</p></div>
          <div className="project-list">{projects.map((project, i) => <article className="project-row" key={project.name}><span className="project-index">0{i + 1}</span><div><p>{project.category}</p><h3>{project.name}</h3></div><p className="project-description">{project.text}</p><span className="project-arrow"><ArrowUpRight /></span></article>)}</div>
        </div>
      </section>

      <section className="about section-pad" id="apropos">
        <div className="container about-grid"><div><p className="section-kicker">05 — À PROPOS</p><h2>Une vision locale.<br /><em>Une ambition ouverte.</em></h2></div><div><p className="about-text">Nous croyons à une technologie accessible, utile et conçue pour répondre aux réalités du terrain. Depuis la Côte d’Ivoire, XPointFusion développe une vision tournée vers la collaboration, la fiabilité et l’innovation.</p><div className="about-values"><span>Écoute</span><span>Rigueur</span><span>Créativité</span><span>Engagement</span></div></div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="container contact-panel"><div><p className="section-kicker">06 — CONTACT</p><h2>Un projet en tête ?<br /><em>Construisons-le.</em></h2><p>Parlez-nous de votre besoin. Nous vous répondrons pour étudier la meilleure manière d'avancer.</p></div><div className="contact-actions"><a className="btn btn-gold" href="mailto:xpointfusion.lhd@gmail.com?subject=Projet%20XPointFusion">Nous contacter <ArrowUpRight size={18} /></a><a className="contact-email" href="mailto:xpointfusion.lhd@gmail.com"><Mail size={17} /> xpointfusion.lhd@gmail.com</a><span className="contact-location"><MapPin size={17} /> Côte d’Ivoire</span></div></div>
      </section>
    </main>

    <footer className="footer"><div className="container footer-main"><Brand /><p>Technologie, innovation<br />et impact.</p><div className="footer-links">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href="#contact">Contact</a></div><a className="footer-top" href="#accueil">Retour en haut ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} XPointFusion.org. Tous droits réservés.</span><span>Conçu avec vision et exigence.</span></div></footer>
  </div>;
}

export default App;