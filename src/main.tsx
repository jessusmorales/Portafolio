import { StrictMode, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUp, Award, Braces, Check, ChevronLeft, ChevronRight, CirclePlay,
  Code2, Copy, ExternalLink, FileDown, FileText, Globe2, Layers3, Mail, MapPin,
  Menu, MessageCircle, Moon, Pause, PanelsTopLeft, Play, Sun, UsersRound, X,
} from 'lucide-react';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import { certificates, media, profile, projects, questions } from './content';
import type { Category, Project } from './content';
import './styles.css';

const sections = [
  ['proyectos', 'Proyectos'], ['sobre-mi', 'Sobre mí'], ['trayectoria', 'Trayectoria'],
  ['competencias', 'Competencias'], ['anexos', 'Anexos'],
];
const filters: ('Todos' | Category)[] = ['Todos', 'Frontend', 'Full stack', 'Backend'];
const secondaryProjects = [
  { name: 'Solfeo UPCH', text: 'Interfaz web para un intérprete musical que genera partituras y audio.', url: 'https://github.com/Fx2048/SolfeoUPCH' },
  { name: 'Predicción de deserción', text: 'Análisis de datos académicos y comparación de tres modelos en Python.', url: 'https://github.com/VictorRiveraT/Prediccion-de-Desercion-de-Estudiantes-Universitarios' },
  { name: 'DataDuino', text: 'Integración de software y electrónica en un prototipo con Arduino.', url: 'https://github.com/tjipx71/DataDuino' },
  { name: 'Monitoreo de calidad de aceite', text: 'Calibración de sensores y dashboard para interpretar mediciones de capacitancia y turbidez.', url: 'https://github.com/VictorRiveraT/Proyectos-de-Ingenier-a-1' },
  { name: 'Simulación blockchain', text: 'Lógica backend para explorar bloques, transacciones y consenso.', url: 'https://github.com/VictorRiveraT/Simulaci-n-Blockchain' },
  { name: 'Videojuego orientado a objetos', text: 'Programación de mecánicas, estados y reglas de interacción con una arquitectura modular.' },
];

function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

function Modal({ label, close, children }: { label: string; close: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement;
    element?.showModal();
    document.body.classList.add('modal-open');
    return () => {
      element?.close();
      document.body.classList.remove('modal-open');
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); close(); }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
    <div className="dialog-body">
      <div className="dialog-bar"><span id="dialog-title">{label}</span><button type="button" className="icon-button" aria-label="Cerrar" onClick={close}><X size={19} /></button></div>
      {children}
    </div>
  </dialog>;
}

function ProjectDetail({ project, close }: { project: Project; close: () => void }) {
  const [slide, setSlide] = useState(0);
  const capture = project.captures[slide];
  const total = project.captures.length;
  const changeSlide = (step: number) => setSlide((current) => (current + step + total) % total);

  return <Modal label={project.name} close={close}>
    <section className="project-detail" onKeyDown={(event) => {
      if (total < 2) return;
      if (event.key === 'ArrowLeft') changeSlide(-1);
      if (event.key === 'ArrowRight') changeSlide(1);
    }}>
      <figure className="gallery">
        <img src={media(capture.file)} alt={capture.alt} width="1440" height="970" />
        <figcaption>
          <span aria-live="polite">{capture.label}{total > 1 && ` · ${slide + 1} de ${total}`}</span>
          {total > 1 && <div className="gallery-controls">
            <button className="icon-button" type="button" onClick={() => changeSlide(-1)} aria-label="Captura anterior"><ChevronLeft size={18} /></button>
            <button className="icon-button" type="button" onClick={() => changeSlide(1)} aria-label="Captura siguiente"><ChevronRight size={18} /></button>
          </div>}
        </figcaption>
      </figure>
      <div className="detail-copy">
        <div><h3>El problema</h3><p>{project.challenge}</p></div>
        <div><h3>La implementación</h3><p>{project.implementation}</p></div>
        {project.contribution && <div><h3>Mi aporte</h3><p>{project.contribution}</p></div>}
        <div className="talking-point"><MessageCircle size={19} /><div><h3>Para conversar en la entrevista</h3><p>{project.talkingPoint}</p></div></div>
        <div className="actions">
          {project.demo && <External href={project.demo} className="button primary"><CirclePlay size={18} /> Abrir demo</External>}
          {project.code && <External href={project.code} className="button secondary"><Code2 size={18} /> Ver código</External>}
        </div>
      </div>
    </section>
  </Modal>;
}

function Interview({ close }: { close: () => void }) {
  const [step, setStep] = useState(0);
  const question = questions[step];
  return <Modal label="Modo entrevista" close={close}>
    <div className="interview">
      <div className="interview-progress" aria-label={`Pregunta ${step + 1} de ${questions.length}`}>
        {questions.map((item, index) => <button type="button" key={item.title} onClick={() => setStep(index)} className={index <= step ? 'filled' : ''} aria-label={`Pregunta ${index + 1}: ${item.title}`} aria-current={index === step ? 'step' : undefined} />)}
      </div>
      <div className="interview-question" aria-live="polite"><p className="eyebrow">Pregunta {step + 1} de {questions.length}</p><h2>{question.title}</h2><p>{question.prompt}</p></div>
      <a className="button secondary" href={question.href} onClick={close}>{question.action}</a>
      <div className="interview-controls">
        <button className="button secondary" type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Anterior</button>
        <button className="button primary" type="button" onClick={() => step === questions.length - 1 ? close() : setStep(step + 1)}>{step === questions.length - 1 ? 'Finalizar' : 'Siguiente'}</button>
      </div>
    </div>
  </Modal>;
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark');
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos');
  const [selection, setSelection] = useState<Project | null>(null);
  const [interview, setInterview] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#151714' : '#f5f4ed');
  }, [theme]);

  useEffect(() => {
    const trackSection = () => {
      const offset = Math.min(window.innerHeight * 0.3, 240);
      const current = sections.findLast(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < offset);
      setActiveSection(current?.[0] ?? '');
    };
    trackSection();
    window.addEventListener('scroll', trackSection, { passive: true });
    window.addEventListener('resize', trackSection);
    return () => {
      window.removeEventListener('scroll', trackSection);
      window.removeEventListener('resize', trackSection);
    };
  }, []);

  useEffect(() => {
    if (!copyStatus) return;
    const timeout = window.setTimeout(() => setCopyStatus(''), 3600);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('Correo copiado');
    } catch {
      setCopyStatus('Puedes seleccionar la dirección de correo.');
    }
  }

  const visibleProjects = filter === 'Todos' ? projects : projects.filter((project) => project.category === filter);
  const icon = theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />;

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="Jesús Morales, inicio" onClick={() => setMenuOpen(false)}><span className="brand-mark" aria-hidden="true"><Braces size={23} strokeWidth={2.3} /></span><span>Jesús<span className="brand-divider">/</span>Morales</span></a>
        <nav id="main-nav" aria-label="Navegación principal" className={menuOpen ? 'navigation open' : 'navigation'}>
          {sections.map(([id, title]) => <a href={`#${id}`} key={id} aria-current={activeSection === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{title}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-button" type="button" aria-label={theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{icon}</button>
          <button className="button header-interview" type="button" aria-label="Modo entrevista" onClick={() => { setMenuOpen(false); setInterview(true); }}><CirclePlay size={18} /><span><span className="interview-prefix">Modo </span>entrevista</span></button>
          <button className="icon-button menu-button" type="button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
    </header>

    <main id="contenido">
      <section id="inicio" className={`hero ${paused ? 'paused' : ''}`} onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || paused) return;
        const hero = event.currentTarget;
        const bounds = hero.getBoundingClientRect();
        hero.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        hero.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
      }}>
        <div className="hero-atmosphere" aria-hidden="true"><div className="glow" /><div className="pointer-glow" /></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-kicker"><span /> Desarrollo web <i /> Lima, Perú</p>
            <h1>Jesús <br /><span>Morales<span className="name-period">.</span></span></h1>
            <p className="hero-description">Estudio Ingeniería Informática y construyo interfaces web que convierten datos y procesos en decisiones claras.</p>
            <div className="actions hero-actions">
              <a className="button primary" href="#proyectos"><PanelsTopLeft size={19} /> Explorar proyectos</a>
              <a className="button secondary" href={profile.cv} download><FileDown size={19} /> Descargar CV</a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <img src={media('jesus-morales.webp')} width="741" height="1000" fetchPriority="high" alt="Retrato de Jesús Anselmo Morales Alvarado" />
              <span className="portrait-corner top-left" /><span className="portrait-corner top-right" /><span className="portrait-corner bottom-left" /><span className="portrait-corner bottom-right" />
            </div>
            <figcaption><span className="portrait-mark" aria-hidden="true">JM</span><span><strong>Jesús Anselmo Morales Alvarado</strong><small>Ingeniería Informática · UPCH</small></span></figcaption>
          </figure>
        </div>
        <div className="container hero-footer">
          <div className="profile-links">
            <External href={profile.github}><Code2 size={17} /> GitHub</External>
            <External href={profile.linkedin}><span className="linkedin-icon" aria-hidden="true">in</span> LinkedIn</External>
          </div>
          <a className="scroll-link" href="#proyectos">Proyectos <ArrowDown size={16} /></a>
          <button className="icon-button motion-button" type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? 'Reanudar animación de fondo' : 'Pausar animación de fondo'}>{paused ? <Play size={17} /> : <Pause size={17} />}</button>
        </div>
      </section>

      <section className="section work-section" id="proyectos">
        <div className="container">
          <div className="section-head work-head">
            <div><p className="eyebrow section-kicker">Trabajo seleccionado</p><h2>Proyectos<span>.</span></h2></div>
            <div className="filters" role="group" aria-label="Filtrar proyectos por área">
              {filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
            </div>
          </div>
          <span className="visually-hidden" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'proyecto visible' : 'proyectos visibles'}</span>
          <div className="project-grid">
            {visibleProjects.map((project) => <article className="project-card" key={project.id} data-project={project.id}>
              <button className="project-image" type="button" onClick={() => setSelection(project)} aria-label={`Ver capturas de ${project.name}`}>
                <img src={media(project.captures[0].file)} alt={project.captures[0].alt} width="1440" height="970" loading="lazy" />
              </button>
              <div className="card-content">
                <p className="project-context">{project.category}<span />{project.context}</p>
                <h3>{project.name}</h3><p className="card-summary">{project.summary}</p>
                <ul className="tag-list" aria-label="Tecnologías">{project.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <div className="card-links"><button className="text-button" type="button" onClick={() => setSelection(project)}>Ver caso</button>{project.demo && <External href={project.demo}><ExternalLink size={15} /> Demo</External>}{project.code && <External href={project.code}><Code2 size={16} /> Código</External>}</div>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section about-section" id="sobre-mi">
        <div className="container about-grid">
          <div className="section-head"><div><p className="eyebrow section-kicker">Perfil</p><h2>Sobre mí<span>.</span></h2></div></div>
          <div className="about-content">
            <p className="lead">Me interesa el momento en que una decisión técnica cambia la experiencia de quien usa una aplicación.</p>
            <p>Soy Jesús Anselmo Morales Alvarado, estudiante de octavo ciclo de Ingeniería Informática en la Universidad Peruana Cayetano Heredia. Este portafolio reúne lo que he construido durante mi formación y las decisiones que puedo explicar en una entrevista de desarrollo web.</p>
            <p>Busco prácticas o una posición junior en frontend. Me gusta convertir requerimientos en componentes que se puedan probar y conectar la interfaz con los servicios y los datos que la sostienen.</p>
            <div className="tech-grid">
              <div><Layers3 size={23} /><h3>Interfaces</h3><p>React, Next.js, TypeScript, HTML y CSS.</p></div>
              <div><Braces size={23} /><h3>Servicios y datos</h3><p>Node.js, Python, APIs REST y PostgreSQL.</p></div>
              <div><Code2 size={23} /><h3>Herramientas</h3><p>Git, GitHub, Docker y Linux.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="trayectoria">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow section-kicker">Desarrollo profesional</p><h2>Trayectoria<span>.</span></h2></div><a className="button secondary" href={profile.cv} download><FileDown size={19} /> Descargar CV</a></div>
          <div className="career-grid">
            <article className="career-card"><div className="card-icon"><Globe2 size={25} /></div><p className="eyebrow">Educación</p><h3>Ingeniería Informática</h3><p>Universidad Peruana Cayetano Heredia</p><p className="muted">2023–2027 (estimado) · Octavo ciclo</p><p className="muted">Español nativo · Inglés intermedio (B1)</p><External href={profile.linkedin} className="text-button">Ver perfil en LinkedIn</External></article>
            <div className="certificates"><h3>Certificaciones</h3>{certificates.map((cert) => <External key={cert.code} href={media(cert.file)} className="certificate"><Award size={25} /><span><strong>{cert.name}</strong><small>CertiProf · {cert.code} · {cert.date}</small></span><span className="certificate-action"><FileText size={18} /><span className="visually-hidden">Ver certificado en PDF</span></span></External>)}</div>
          </div>
        </div>
      </section>

      <section className="section competencies-section" id="competencias">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow section-kicker">Competencias blandas</p><h2>Cómo trabajo<span>.</span></h2></div></div>
          <div className="competencies-grid">
            <article className="competency-story"><UsersRound size={30} /><h3>Colaboración en Hiraoka Services</h3><p>En el equipo de la Oficina de Proyectos de Informática participé en lógica de negocio, persistencia y flujos para usuarios. Esa experiencia me enseñó a mirar cómo un cambio en el backend afecta el trabajo de quienes integran la interfaz y validan el sistema.</p><button className="text-button" type="button" onClick={() => setSelection(projects.find((project) => project.id === 'hiraoka') ?? null)}>Ver el caso de Hiraoka</button></article>
            <div className="competency-notes">
              <details open><summary>Comunicación técnica</summary><p>Al explicar una decisión, empiezo por el requerimiento y sigo con el efecto que tiene sobre el flujo de usuario. Eso facilita discutir el cambio con personas de otras áreas.</p></details>
              <details><summary>Adaptabilidad</summary><p>Los proyectos de frontend, backend y datos me han enseñado a identificar primero qué necesito aprender para resolver el problema concreto.</p></details>
              <details><summary>Organización del trabajo</summary><p>Divido un requerimiento en pasos que se puedan revisar y uso Git para conservar el contexto de los cambios.</p></details>
            </div>
          </div>
        </div>
      </section>

      <section className="section annex-section" id="anexos">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow section-kicker">Evidencias complementarias</p><h2>Anexos<span>.</span></h2></div></div>
          <div className="annex-grid">
            {secondaryProjects.map((project) => {
              const summary = <><Code2 size={21} /><strong>{project.name}</strong><p>{project.text}</p></>;
              return project.url
                ? <External href={project.url} className="annex-link" key={project.name}>{summary}<span>Ver repositorio <ExternalLink size={14} /></span></External>
                : <article className="annex-link" key={project.name}>{summary}</article>;
            })}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="container contact-inner"><div><p className="eyebrow"><MapPin size={17} /> Lima, Perú</p><h2>Hablemos de web<span>.</span></h2><p>Disponible para prácticas, posiciones junior y proyectos freelance.</p></div><div className="contact-actions"><a className="button dark-button" href={`mailto:${profile.email}`}><Mail size={19} /> Escribir correo</a><div className="copy-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" className="icon-button" onClick={copyEmail} aria-label="Copiar correo">{copyStatus === 'Correo copiado' ? <Check size={17} /> : <Copy size={17} />}</button></div><span role="status" className="copy-status">{copyStatus}</span></div></div>
      </section>
    </main>

    <footer className="site-footer"><div className="container footer-inner"><span>© 2026 Jesús Morales</span><div><External href={profile.github}>GitHub</External><External href={profile.linkedin}>LinkedIn</External><a href="#inicio">Volver arriba <ArrowUp size={15} /></a></div></div></footer>
    {selection && <ProjectDetail project={selection} close={() => setSelection(null)} />}
    {interview && <Interview close={() => setInterview(false)} />}
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
