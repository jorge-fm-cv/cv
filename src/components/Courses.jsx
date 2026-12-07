import { courses } from '../data/courses.js'

export default function Courses() {
  return (
    <section className="courses" aria-labelledby="courses-title">
      <h2 id="courses-title">Cursos y certificaciones</h2>

      {courses.map((course) => (
        <article className="course" key={course.url}>
          <h3>
            <a href={course.url} target="_blank" rel="noopener noreferrer">
              {course.title}
            </a>
            <span className="course-platform"> · {course.platform}</span>
          </h3>
          <p>{course.description}</p>
        </article>
      ))}
    </section>
  )
}