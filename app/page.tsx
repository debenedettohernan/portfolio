const skills = [
  "Java",
  "Spring Boot",
  "JavaScript",
  "Backend",
  "Frontend",
  "AWS",
  "Bootstrap",
  "Git",
  "SVN",
  "Ciberseguridad",
  "Analisis de sistemas",
  "Refactorizacion",
];

const highlights = [
  {
    value: "5+",
    label: "anos desarrollando soluciones web",
  },
  {
    value: "800h",
    label: "bootcamp full stack con metodologia agil",
  },
  {
    value: "Full",
    label: "vision backend, frontend, datos y seguridad",
  },
];

const experience = [
  {
    company: "EY",
    role: "Desarrollador de Java y Web",
    period: "Julio 2021 - Presente",
    location: "Argentina",
    details: [
      "Deteccion y resolucion de vulnerabilidades en codigo, dependencias y cabeceras para fortalecer aplicaciones frente a ciberataques.",
      "Participacion en iniciativas de refactorizacion de aplicaciones web, cubriendo backend, frontend y migracion de datos mediante procesos batch.",
      "Capacitacion y practica orientada a hacking etico y seguridad aplicativa.",
    ],
  },
  {
    company: "MindHub LA",
    role: "Desarrollador Web Full Stack Java",
    period: "Enero 2021 - Presente",
    location: "Provincia de Buenos Aires, Argentina",
    details: [
      "Bootcamp intensivo de 800 horas basado en learn by doing y dinamicas de trabajo agil.",
      "Construccion de proyectos como Soccer League Website, una aplicacion mobile relacionada, Open Government Website y un juego de batalla naval.",
      "Trabajo con HTML, CSS, JavaScript y Java bajo requerimientos diarios, planificacion y fechas comprometidas de entrega.",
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
      <section className="hero section-shell">
        <nav className="nav" aria-label="Principal">
          <a className="brand" href="#top" aria-label="Inicio">
            HD
          </a>
          <div className="nav-links">
            <a href="#perfil">Perfil</a>
            <a href="#trayectoria">Trayectoria</a>
            <a href="#portfolio">Portfolio</a>
            <a href="mailto:hernan.debenedetto@hotmail.com">Contacto</a>
          </div>
        </nav>

        <div className="hero-grid" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Bahia Blanca, Argentina | Backend SSR</p>
            <h1>Hernan Debenedetto</h1>
            <p className="lead">
              Desarrollador Java y web orientado a modernizar, proteger y mantener aplicaciones empresariales con criterio tecnico, vision sistemica y foco en calidad.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="mailto:hernan.debenedetto@hotmail.com">
                Contactar
              </a>
              <a className="button secondary" href="https://www.linkedin.com/in/hernandt" target="_blank" rel="noreferrer">
                Ver LinkedIn
              </a>
            </div>
          </div>

          <aside className="profile-card" aria-label="Resumen profesional">
            <div className="orb" />
            <p className="card-label">Especialidad</p>
            <h2>Java | Spring Boot | Seguridad aplicativa</h2>
            <p>
              Experiencia combinando backend, frontend, migraciones de datos y hardening de aplicaciones para equipos corporativos.
            </p>
            <div className="signal-row">
              <span>Codigo seguro</span>
              <span>Modernizacion</span>
              <span>Entrega agil</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="stats section-shell" aria-label="Indicadores profesionales">
        {highlights.map((item) => (
          <div className="stat" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="about section-shell" id="perfil">
        <div className="section-heading">
          <p className="eyebrow">Perfil</p>
          <h2>Desarrollo pragmatico con foco en calidad, seguridad y colaboracion.</h2>
        </div>
        <div className="about-copy">
          <p>
            Actualmente trabaja como desarrollador Java Spring en EY, resolviendo vulnerabilidades de codigo, dependencias y cabeceras para que las aplicaciones sean mas seguras y resilientes. Tambien participa en proyectos de refactorizacion de aplicaciones web, aportando en backend, frontend y migracion de datos.
          </p>
          <p>
            Su formacion como estudiante de Analisis de Sistemas complementa una mirada tecnica orientada a entender problemas de negocio, proponer soluciones efectivas y colaborar con equipos diversos. Se define como una persona empatica, honesta y comprometida con la mejora continua.
          </p>
        </div>
      </section>

      <section className="skills section-shell" aria-label="Aptitudes tecnicas">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </section>

      <section className="timeline section-shell" id="trayectoria">
        <div className="section-heading">
          <p className="eyebrow">Trayectoria</p>
          <h2>Experiencia en desarrollo, seguridad y evolucion de aplicaciones.</h2>
        </div>
        <div className="timeline-list">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <div>
                <p className="period">{item.period}</p>
                <h3>{item.company}</h3>
                <p className="role">{item.role}</p>
                <p className="location">{item.location}</p>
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

      <section className="education section-shell">
        <div className="section-heading">
          <p className="eyebrow">Formacion</p>
          <h2>Base academica y practica full stack.</h2>
        </div>
        <div className="education-grid">
          {education.map((item) => (
            <div className="education-card" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="portfolio section-shell" id="portfolio">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>Un espacio preparado para futuros proyectos destacados.</h2>
          <p>
            La estructura ya contempla publicar casos de estudio, repositorios, productos internos, migraciones, automatizaciones o piezas de software con impacto medible.
          </p>
        </div>
        <a className="button secondary" href="mailto:hernan.debenedetto@hotmail.com?subject=Consulta%20sobre%20portfolio">
          Solicitar portfolio
        </a>
      </section>

      <footer className="footer section-shell">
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
