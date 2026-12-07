const jobs = [
  {
    title: 'Desarrollador FullStack',
    company: 'Mysourcing',
    date: 'enero 2022 - mayo 2026',
    content: (
      <>
        <p>
          Lideré el desarrollo de <strong>MySourcing Link</strong>, una plataforma SaaS de gestión de
          nómina orientada al mercado mexicano, enfocada en la recolección de incidencias, administración
          de obligaciones patronales y exportación de información hacia sistemas externos como{' '}
          <strong>NOI, Aspel, CONTPAQi y SAP</strong>.
        </p>
        <p>
          <strong>Funciones y responsabilidades:</strong>
        </p>
        <ul>
          <li>Liderazgo técnico en el desarrollo de una plataforma SaaS para gestión de nómina.</li>
          <li>Desarrollo de módulos para recolección, validación y administración de incidencias de nómina.</li>
          <li>Implementación de un motor multi-fuente para eliminar captura manual y reducir errores de dispersión.</li>
          <li>Desarrollo de flujos de validación adaptativos por cliente y por tipo de operación.</li>
          <li>Implementación de roles granulares como Operator, Client, Capturador, Validador y Autorizador.</li>
          <li>Gestión de obligaciones patronales relacionadas con IMSS, INFONAVIT y FONACOT.</li>
          <li>Desarrollo de funcionalidades para asignación masiva y trazabilidad por periodo.</li>
          <li>Integración y exportación de datos hacia sistemas externos como NOI, Aspel, CONTPAQi y SAP.</li>
          <li>Optimización de procesos operativos en entornos multiempresa.</li>
          <li>Mejora continua de rendimiento, seguridad, mantenibilidad y experiencia de usuario.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Desarrollador FullStack',
    company: 'In Ment',
    date: 'junio 2021 - enero 2022',
    content: (
      <p>
        Lideré de manera integral el diseño, desarrollo, despliegue e implementación de soluciones
        tecnológicas avanzadas, enfocadas en plataformas de <em>dropshipping</em> y sistemas de punto de
        venta (POS) para la gestión y control operativo de almacenes. Con una participación activa en todas
        las capas del ciclo de vida del software, asumí la responsabilidad directa de definir la
        arquitectura técnica del sistema, construir interfaces de usuario altamente funcionales, programar
        servicios de servidor robustos, estructurar modelos de datos relacionales y diseñar APIs REST
        eficientes para garantizar la interoperabilidad de todo el ecosistema digital.
      </p>
    ),
  },
  {
    title: 'Desarrollador FullStack',
    company: 'General Datacomm de Mexico',
    date: 'enero 2019 - junio 2021',
    content: (
      <p>
        Participé activamente en el desarrollo, integración y optimización de aplicaciones web
        empresariales y gubernamentales de alta criticidad, enfocadas en el sector salud. Formé parte del
        equipo técnico responsable del Expediente Clínico del Estado de Quintana Roo y de un sistema ERP
        especializado para los Servicios de Salud de dicho estado (SESA QROO). El rol se centró en la
        construcción de interfaces de usuario avanzadas y su correcta comunicación con los servicios e
        infraestructura del backend, asegurando la calidad del código, la estabilidad de los sistemas y el
        cumplimiento estricto de los requerimientos normativos y funcionales de las instituciones.
      </p>
    ),
  },
  {
    title: 'Desarrollador FullStack',
    company: 'Instituto Quintanarroence de la Juventud',
    date: 'enero 2018 - diciembre 2018',
    content: (
      <p>
        Desarrollé, optimicé y di mantenimiento a soluciones web complejas enfocadas en la gestión, cálculo
        y automatización de procesos de nómina. Fui responsable de la integración integral entre la
        interfaz de usuario, la lógica de servidor y la base de datos, participando en el diseño e
        implementación de sistemas críticos para el timbrado fiscal, el procesamiento de percepciones y
        deducciones, y la dispersión de comprobantes, manteniendo un enfoque estricto en el rendimiento, la
        usabilidad y la seguridad de la información financiera.
      </p>
    ),
  },
  {
    title: 'Desarrollador FullStack',
    company: 'Soluciones Punto singular',
    date: 'julio 2017 - diciembre 2017',
    content: (
      <p>
        Desarrollé y mantuve aplicaciones Angular y Sprint Boot implementando soluciones efectivas para la
        usabilidad del software.
      </p>
    ),
  },
]

function Job({ job }) {
  return (
    <article className="job">
      <h3>
        <strong>{job.title}</strong>, {job.company}
      </h3>
      <p className="date">{job.date}</p>
      {job.content}
    </article>
  )
}

export default function Experience() {
  return (
    <section className="main-column" aria-labelledby="experience-one">
      <h2 id="experience-one">Experiencia relevante</h2>

      {jobs.map((job) => (
        <Job key={job.company} job={job} />
      ))}
    </section>
  )
}
