import { Link } from 'react-router-dom'
import ProjectActions from './ProjectActions.jsx'
import ProjectScreenshot from './ProjectScreenshot.jsx'

export default function ProjectCard({ project }) {
  const { title, category, status, description, technologies } = project

  return (
    <article className="card project-card">
      <header className="project-header">
        <span className="project-category">{category}</span>
        <h2>{title}</h2>
        <span className="project-status" data-status={status}>{status}</span>
      </header>
      <div className="project-details">
        <ProjectScreenshot project={project} />
        <p>{description}</p>
        <div>
          <h3>Technologies used</h3>
          <ul className="technology-list">
            {technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
        {project.demoNote && <p className="demo-note">{project.demoNote}</p>}
        <ProjectActions project={project} />
        <Link className="button secondary" to={project.caseStudyUrl}>View Case Study</Link>
      </div>
    </article>
  )
}
