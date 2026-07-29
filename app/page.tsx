import { DigitalTwinChat } from "./components/DigitalTwinChat";

const capabilities = [
  "Java",
  "Spring Boot",
  "Seguridad aplicativa",
  "Refactorizacion",
  "Migracion de datos",
  "JavaScript",
  "AWS",
  "Git / SVN",
];

const focusAreas = [
  {
    title: "Backend seguro",
    text: "Resolucion de vulnerabilidades en codigo, dependencias y cabeceras para fortalecer aplicaciones empresariales.",
  },
  {
    title: "Modernizacion web",
    text: "Participacion en refactorizacion de aplicaciones, integrando backend, frontend y procesos batch de datos.",
  },
  {
    title: "Criterio full stack",
    text: "Capacidad para comprender el sistema completo y colaborar con equipos desde la solucion tecnica hasta la entrega.",
  },
];

const experience = [
  {
    company: "EY",
    role: "Desarrollador de Java y Web",
    period: "Julio 2021 - Presente",
    location: "Argentina",
    details: [
      "Deteccion y resolucion de vulnerabilidades en codigo, dependencias y cabeceras.",
      "Proyecto de refactorizacion de aplicaciones web con participacion en backend, frontend y migracion de datos batch.",
      "Capacitacion y practica orientada a hacking etico y seguridad aplicativa.",
    ],
  },
  {
    company: "MindHub LA",
    role: "Desarrollador Web Full Stack Java",
    period: "Enero 2021 - Presente",
    location: "Provincia de Buenos Aires, Argentina",
    details: [
      "Bootcamp intensivo de 800 horas con metodologia learn by doing y dinamicas agiles.",
      "Desarrollo de Soccer League Website, aplicacion mobile relacionada, Open Government Website y batalla naval.",
      "Trabajo con HTML, CSS, JavaScript y Java bajo requerimientos diarios y fechas comprometidas.",
    ],
  },
];

const education = [
  "Tecnicatura Superior en Analisis de Sistemas - Instituto Superior Juan XXIII",
  "Desarrollador Web Full Stack Java - MindHub LA",
  "Bootcamp Desarrollador Web Full Stack Java",
  "Curso de Fundamentos de Java Spring Boot",
];

export default function Home() {
  return (
    <main>
      <section className="console-hero" id="top">
        <nav className="nav shell" aria-label="Principal">
          <a className="brand" href="#top" aria-label="Inicio">
            HD
          </a>
          <div className="nav-links">
            <a href="#perfil">Perfil</a>
            <a href="#experiencia">Experiencia</a>
            <a href="#gemelo-digital">IA Chat</a>
            <a href="#portfolio">Portfolio</a>
            <a href="mailto:hernan.debenedetto@hotmail.com">Contacto</a>
          </div>
        </nav>

        <div className="hero-shell shell">
          <div className="hero-copy">
            <p className="kicker">Backend SSR | Java | Seguridad aplicativa</p>
            <h1>Hernan Debenedetto</h1>
            <p className="lead">
              Desarrollador Java y web orientado a modernizar, proteger y mantener aplicaciones empresariales con vision sistemica, criterio tecnico y foco en calidad.
            </p>
            <div className="hero-actions" aria-label="Acciones principales">
              <a className="button primary" href="mailto:hernan.debenedetto@hotmail.com">
                Contactar
              </a>
              <a className="button secondary" href="https://www.linkedin.com/in/hernandt" target="_blank" rel="noreferrer">
                Ver LinkedIn
              </a>
            </div>
          </div>

          <aside className="command-panel" aria-label="Resumen ejecutivo">
            <div className="panel-header">
              <span>Professional Signal</span>
              <span>Active</span>
            </div>
            <div className="identity-block">
              <p>Especialidad</p>
              <h2>Java Spring Boot con foco en seguridad, refactor y entrega full stack.</h2>
            </div>
            <dl className="signal-grid">
              <div>
                <dt>Experiencia</dt>
                <dd>5+ anos</dd>
              </div>
              <div>
                <dt>Bootcamp</dt>
                <dd>800h</dd>
              </div>
              <div>
                <dt>Ubicacion</dt>
                <dd>Bahia Blanca</dd>
              </div>
              <div>
                <dt>Perfil</dt>
                <dd>Backend / Web</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="capability-strip shell" aria-label="Capacidades tecnicas">
        {capabilities.map((capability) => (
          <span key={capability}>{capability}</span>
        ))}
      </section>

      <section className="profile-section shell" id="perfil">
        <div className="section-intro">
          <p className="kicker">Perfil profesional</p>
          <h2>Una combinacion de backend seguro, mirada full stack y contexto corporativo.</h2>
        </div>
        <div className="profile-copy">
          <p>
            Actualmente trabaja como desarrollador Java Spring en EY, resolviendo vulnerabilidades de codigo, dependencias y cabeceras para que las aplicaciones sean mas seguras y resilientes.
          </p>
          <p>
            Su formacion en Analisis de Sistemas refuerza una forma de trabajo orientada a entender necesidades, colaborar con equipos y convertir problemas de negocio en soluciones tecnicas concretas.
          </p>
        </div>
      </section>

      <section className="focus-grid shell" aria-label="Focos de valor">
        {focusAreas.map((area) => (
          <article className="focus-card" key={area.title}>
            <span />
            <h3>{area.title}</h3>
            <p>{area.text}</p>
          </article>
        ))}
      </section>

      <section className="experience-section shell" id="experiencia">
        <div className="section-intro compact">
          <p className="kicker">Trayectoria</p>
          <h2>Experiencia aplicada en desarrollo, seguridad y evolucion de aplicaciones.</h2>
        </div>

        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-meta">
                <p>{item.period}</p>
                <h3>{item.company}</h3>
                <span>{item.role}</span>
                <small>{item.location}</small>
              </div>
              <ul>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="education-section shell">
        <div className="section-intro compact">
          <p className="kicker">Formacion</p>
          <h2>Base academica y practica para sostener crecimiento tecnico.</h2>
        </div>
        <div className="education-list">
          {education.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </section>

      <DigitalTwinChat />

      <section className="portfolio-section shell" id="portfolio">
        <div>
          <p className="kicker">Portfolio futuro</p>
          <h2>Preparado para publicar proyectos reales cuando esten listos.</h2>
          <p>
            Esta seccion queda reservada para casos de estudio, repositorios o piezas de software verificables. La pagina evita inventar proyectos y prioriza evidencia profesional real.
          </p>
        </div>
        <a className="button primary" href="mailto:hernan.debenedetto@hotmail.com?subject=Consulta%20profesional">
          Iniciar conversacion
        </a>
      </section>

      <footer className="footer shell">
        <span>Hernan Debenedetto</span>
        <div>
          <a href="mailto:hernan.debenedetto@hotmail.com">hernan.debenedetto@hotmail.com</a>
          <a href="https://www.linkedin.com/in/hernandt" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>
    </main>
  );
}
