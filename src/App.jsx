import { useEffect, useState } from "react";

const courses = [
  {
    slug: "fumetto",
    title: "Fumetto",
    tagline: "Dalla sceneggiatura alla tavola inchiostrata",
    duration: "3 anni · 600 ore/anno",
    format: "In presenza, aula da 14 studenti",
    image: "/assets/course-fumetto.png",
    description:
      "Un percorso completo sul linguaggio della narrazione disegnata: storyboard, regia della tavola, china, lettering e costruzione di un portfolio pronto per gli editori.",
    program: [
      "Anatomia e figura in movimento",
      "Sceneggiatura e regia della tavola",
      "China, retini e bianco e nero",
      "Colore digitale e lettering",
      "Portfolio e rapporto con gli editori",
    ],
  },
  {
    slug: "illustrazione",
    title: "Illustrazione",
    tagline: "Immagini che raccontano prima delle parole",
    duration: "2 anni · 480 ore/anno",
    format: "In presenza + revisioni online",
    image: "/assets/course-illustrazione.png",
    description:
      "Tecniche tradizionali e digitali per l'editoria, l'infanzia e la comunicazione. Ogni semestre si chiude con un progetto reale commissionato da uno studio partner.",
    program: [
      "Disegno dal vero e sintesi grafica",
      "Colore, materia e texture",
      "Illustrazione per l'infanzia",
      "Editoria e copertine",
      "Identità visiva dell'illustratore",
    ],
  },
  {
    slug: "game-design",
    title: "Game Design",
    tagline: "Sistemi, livelli e mondi giocabili",
    duration: "2 anni · 520 ore/anno",
    format: "Laboratorio ibrido con team di progetto",
    image: "/assets/course-gamedesign.png",
    description:
      "Dal concept al prototipo giocabile: game loop, level design, narrativa interattiva e produzione in team, con playtest continui e una demo finale pubblicabile.",
    program: [
      "Fondamenti di game design e game loop",
      "Level design e prototipazione rapida",
      "Concept art e direzione artistica",
      "Narrativa interattiva",
      "Produzione, playtest e publishing",
    ],
  },
];

const navItems = [
  ["/", "Home"],
  ["/corsi", "Corsi"],
  ["/chi-siamo", "Chi siamo"],
  ["/contatti", "Contatti"],
];

function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function RouteLink({ href, children, className = "", onClick }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const currentPath = window.location.pathname;

  return (
    <header className="site-header">
      <div className="announcement">Iscrizioni aperte · anno accademico 2026/27</div>
      <div className="header-main">
        <div className="container header-inner">
          <RouteLink href="/" className="brand" onClick={() => setOpen(false)}>
            <img src="/assets/aurora-logo.png" alt="" width="48" height="48" />
            <span>Aurora<br />Academy</span>
          </RouteLink>

          <nav className="desktop-nav" aria-label="Navigazione principale">
            {navItems.map(([href, label]) => (
              <RouteLink
                key={href}
                href={href}
                className={`nav-link ${currentPath === href ? "is-active" : ""}`}
              >
                {label}
              </RouteLink>
            ))}
            <RouteLink href="/contatti" className="button button-red">Richiedi info</RouteLink>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Chiudi" : "Menu"}
          </button>
        </div>
        {open && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Navigazione mobile">
            {navItems.map(([href, label]) => (
              <RouteLink key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </RouteLink>
            ))}
            <RouteLink href="/contatti" className="mobile-cta" onClick={() => setOpen(false)}>
              Richiedi informazioni
            </RouteLink>
          </nav>
        )}
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="container footer-grid">
          <div>
            <h2>Aurora Academy</h2>
            <p>Scuola di fumetto, illustrazione e game design. Via delle Officine 12, Cagliari.</p>
          </div>
          <div>
            <p className="eyebrow yellow-text">Naviga</p>
            <div className="footer-links">
              <RouteLink href="/corsi">Corsi</RouteLink>
              <RouteLink href="/chi-siamo">Chi siamo</RouteLink>
              <RouteLink href="/contatti">Contatti</RouteLink>
            </div>
          </div>
          <div>
            <p className="eyebrow yellow-text">Seguici</p>
            <div className="social-links">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
              <a href="mailto:info@auroraacademy.it">Email</a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-legal">© {new Date().getFullYear()} Aurora Academy — tutti i diritti riservati</div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <section className="hero hero-dark">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow yellow-text">Cagliari · dal 2009</p>
            <h1>Impara a<br />disegnare<br /><span>storie</span> vere.</h1>
            <p className="hero-copy">Tre corsi, un solo metodo: tavolo, matita e revisione continua con chi lavora ogni giorno nell&apos;editoria e nei videogiochi.</p>
            <div className="button-row">
              <RouteLink href="/corsi" className="button button-yellow">Scopri i corsi</RouteLink>
              <RouteLink href="/contatti" className="button button-outline">Richiedi informazioni</RouteLink>
            </div>
          </div>
          <img className="hero-image" src="/assets/hero-studio.png" alt="Studente che disegna in uno studio creativo" width="1600" height="1000" />
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-grid">
          <div><strong>14</strong><span>studenti per aula</span></div>
          <div><strong>87%</strong><span>diplomati che lavorano nel settore</span></div>
          <div><strong>40+</strong><span>docenti e professionisti ospiti</span></div>
        </div>
      </section>

      <section className="section courses-section">
        <div className="container">
          <p className="eyebrow red-text">I percorsi</p>
          <h2>Tre corsi, nessuna teoria inutile</h2>
          <div className="course-grid">
            {courses.map((course) => <CourseCard key={course.slug} course={course} />)}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2>Porta il tuo quaderno: le selezioni partono da un disegno.</h2>
          <RouteLink href="/contatti" className="button button-outline">Prenota un colloquio</RouteLink>
        </div>
      </section>
    </>
  );
}

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <img src={course.image} alt={`Corso di ${course.title}`} width="1200" height="900" loading="lazy" />
      <div className="course-card-body">
        <h3>{course.title}</h3>
        <p>{course.tagline}</p>
        <span className="eyebrow red-text">{course.duration}</span>
        <RouteLink href={`/corsi#${course.slug}`} className="text-link">Vedi il programma</RouteLink>
      </div>
    </article>
  );
}

function Courses() {
  return (
    <>
      <PageIntro eyebrow="Offerta formativa" title="I corsi" copy="Ogni percorso alterna lezioni tecniche, laboratorio e revisione individuale. Le classi restano piccole per scelta." accent="red" />
      <section className="section">
        <div className="container course-list">
          {courses.map((course) => (
            <article className="course-detail" id={course.slug} key={course.slug}>
              <img src={course.image} alt={`Studenti al corso di ${course.title}`} width="1200" height="900" loading="lazy" />
              <div className="course-detail-body">
                <p className="eyebrow red-text">{course.duration}</p>
                <h2>{course.title}</h2>
                <p className="lead">{course.tagline}</p>
                <p>{course.description}</p>
                <p className="course-format"><strong>Formato</strong>{course.format}</p>
                <h3>Programma</h3>
                <ul>{course.program.map((item) => <li key={item}>{item}</li>)}</ul>
                <RouteLink href="/contatti" className="button button-red">Richiedi il programma</RouteLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageIntro eyebrow="Dal 2009" title="Una scuola nata in uno studio di disegno" copy="Metodo di bottega, aule piccole e docenti che lavorano davvero nel settore." accent="dark" />
      <section className="section">
        <div className="container about-grid">
          <img src="/assets/hero-studio.png" alt="Aula di disegno con studenti ai tavoli" width="1400" height="1000" loading="lazy" />
          <div>
            <h2>Il metodo Aurora</h2>
            <p>Abbiamo iniziato in tre, con due tavoli e una fotocopiatrice. Oggi Aurora Academy accoglie ogni anno circa novanta studenti, ma la regola è rimasta la stessa: nessuna classe supera i quattordici posti e ogni tavola viene guardata dal docente.</p>
            <p>I nostri insegnanti sono fumettisti, illustratrici e game designer in attività: quello che si corregge in aula il lunedì è lo stesso lavoro che consegnano a un editore il venerdì.</p>
          </div>
        </div>
      </section>
      <section className="yellow-section">
        <div className="container value-grid">
          {[
            ["Bottega, non aula magna", "Si impara accanto a chi disegna: correzioni a voce, sul foglio, ogni settimana."],
            ["Mano e macchina", "Matita, china e acquerello convivono con tavoletta grafica e motori di gioco."],
            ["Un portfolio vero", "Ogni anno si chiude con un progetto stampato o giocabile, non con un esame."],
          ].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>
      <section className="section slim-cta"><div className="container cta-inner"><h2>Vuoi visitare le aule prima di iscriverti?</h2><RouteLink href="/contatti" className="button button-red">Scrivici</RouteLink></div></section>
    </>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <>
      <PageIntro eyebrow="Parliamone" title="Richiedi informazioni" copy="Rispondiamo entro due giorni lavorativi con programmi, costi e date delle selezioni." accent="dark" />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-form-wrap">
            {sent ? (
              <div className="success-state">
                <p className="eyebrow">Richiesta ricevuta</p>
                <h2>Grazie!</h2>
                <p>Abbiamo ricevuto la tua richiesta. Ti ricontattiamo presto all&apos;indirizzo indicato.</p>
                <button className="button button-outline dark-button" type="button" onClick={() => setSent(false)}>Invia un&apos;altra richiesta</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <div className="form-row">
                  <label>Nome<input name="nome" required /></label>
                  <label>Cognome<input name="cognome" required /></label>
                  <label>Mail<input type="email" name="mail" required /></label>
                  <label>Numero di telefono<input type="tel" name="telefono" /></label>
                </div>
                <fieldset><legend>Genere</legend><label><input type="radio" name="genere" value="Maschile" /> Maschile</label><label><input type="radio" name="genere" value="Femminile" /> Femminile</label></fieldset>
                <label>Corso di interesse<select name="corso" required><option value="">Seleziona un corso</option>{courses.map((course) => <option key={course.slug} value={course.slug}>{course.title}</option>)}</select></label>
                <label>Messaggio<textarea name="messaggio" rows="4" /></label>
                <button className="button button-red" type="submit">Invia richiesta</button>
              </form>
            )}
          </div>
          <aside className="contact-aside">
            <div><h2>Sede</h2><p>Via delle Officine 12<br />09124 Cagliari (CA)</p></div>
            <div><h2>Segreteria</h2><p>Lun–Ven 9:00–17:00<br /><a href="tel:+390701234567">+39 070 123 4567</a><br /><a href="mailto:info@auroraacademy.it">info@auroraacademy.it</a></p></div>
            <div className="open-day"><p className="eyebrow">Open day</p><p>Ogni ultimo sabato del mese, ore 10:00. Ingresso libero con prenotazione.</p></div>
          </aside>
        </div>
      </section>
    </>
  );
}

function PageIntro({ eyebrow, title, copy, accent }) {
  return <section className={`page-intro intro-${accent}`}><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{copy && <p>{copy}</p>}</div></section>;
}

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  let page = <Home />;
  if (path === "/corsi") page = <Courses />;
  if (path === "/chi-siamo") page = <About />;
  if (path === "/contatti") page = <Contact />;

  return <><Header /><main>{page}</main><Footer /></>;
}

export default App;
