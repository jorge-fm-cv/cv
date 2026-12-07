import { education, languages, skills, softSkills } from '../data/cv.js'

function ListSection({ title, items }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <ListSection title="Habilidades" items={skills} />
      <ListSection title="Habilidades blandas" items={softSkills} />
      <section>
        <h2>Formación</h2>
        <p className="education-title">{education.title}</p>
        <p>{education.school}</p>
        <p>{education.period}</p>
      </section>

      

      <section>
        <h2>Idiomas</h2>
        {languages.map((language) => (
          <p key={language}>{language}</p>
        ))}
      </section>
    </aside>
  )
}