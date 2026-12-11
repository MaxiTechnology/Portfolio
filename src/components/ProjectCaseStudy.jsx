import { Link } from 'react-router-dom'
import { caseStudies } from '../data/caseStudies.js'

export default function ProjectCaseStudy({ project }) {
  if (project.caseStudyUrl) {
    return <Link className="button secondary" to={project.caseStudyUrl}>View Case Study</Link>
  }

  return (
    <details className="case-study">
      <summary aria-label={`View Project Details for ${project.title}`}>View Project Details</summary>
      {caseStudies[project.id].map(section => (
        <section key={section.heading}>
          <h3>{section.heading}</h3>
          <p>{section.text}</p>
        </section>
      ))}
      <section>
        <h3>GitHub repository</h3>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Explore the source code</a>
      </section>
      {project.demoUrl && (
        <section>
          <h3>Live demonstration</h3>
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Open the application</a>
          {project.demoNote && <p>{project.demoNote}</p>}
        </section>
      )}
    </details>
  )
}
