import { Link } from 'react-router-dom'
import ProjectActions from '../components/ProjectActions.jsx'
import ProjectScreenshot from '../components/ProjectScreenshot.jsx'
import { caseStudies } from '../data/caseStudies.js'
import { projects } from '../data/projects.js'
import '../styles/projects.css'

export default function ProjectCaseStudyPage({ projectId }) {
  const project = projects.find(project => project.id === projectId)
  const study = caseStudies[project.id]
  const [name, subtitle] = project.title.split(' — ')

  return (
    <article>
      <Link to="/projects">← Back to My Projects</Link>
      <div className="study-intro">
        <header>
          <h1>{name}</h1>
          <p className="page-subtitle">{subtitle || project.category}</p>
          <span className="project-status" data-status={project.status}>{project.status}</span>
          <p>{study.intro || project.description}</p>
        </header>
        <figure>
          <ProjectScreenshot project={project} />
          <figcaption>{study.caption || project.screenshotAlt}</figcaption>
        </figure>
      </div>
      <div className="study-sections">
        <section><h2>Project overview</h2><p>{study.overview}</p></section>
        <section><h2>Problem statement</h2><p>{study.problem}</p></section>
        <section><h2>Project objectives</h2><p>{study.objectives}</p></section>
        <section><h2>Implemented solution</h2><p>{study.solution}</p></section>
        <section className="study-wide">
          <h2>Key system features</h2>
          <ul className="study-features">
            {study.features.map(feature => <li key={feature}>{feature}</li>)}
          </ul>
        </section>
        <section className="study-wide">
          <h2>Methodology</h2>
          <dl className="study-methods">
            {study.methods.map(method => (
              <div key={method.name}>
                <dt>{method.name}</dt>
                <dd>{method.text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="study-wide">
          <h2>Technologies used</h2>
          <ul className="technology-list">
            {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
        </section>
        <section><h2>Current development status</h2><p>{study.status}</p></section>
        <section><h2>Future improvements</h2><p>{study.future}</p></section>
      </div>
      <footer className="study-links">
        <ProjectActions project={project} />
        {project.demoNote && <p className="demo-note">{project.demoNote}</p>}
        <Link className="button secondary" to="/projects">Back to My Projects</Link>
      </footer>
    </article>
  )
}
