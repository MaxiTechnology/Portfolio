import githubMark from '../assets/github-mark.svg'
import ProjectScreenshot from './ProjectScreenshot.jsx'
import ProjectCaseStudy from './ProjectCaseStudy.jsx'

export default function ProjectCard({ project }) {
  const { title, category, status, description, technologies, githubUrl, demoUrl } = project

  return (
    <article className={project.screenshotAboveTitle ? 'card project-card screenshot-first' : 'card project-card'}>
      <header className="project-header">
        {project.screenshotAboveTitle && <ProjectScreenshot project={project} />}
        <span className="project-category">{category}</span>
        <h2>{title}</h2>
        <span className="project-status" data-status={status}>{status}</span>
      </header>
      <div className="project-details">
        {!project.screenshotAboveTitle && <ProjectScreenshot project={project} />}
        <p>{description}</p>
        <div>
          <h3>Technologies used</h3>
          <ul className="technology-list">
            {technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
        {project.demoNote && <p className="demo-note">{project.demoNote}</p>}
        <div className="project-actions">
          {demoUrl && (
            <a className="button primary" href={demoUrl} target="_blank" rel="noopener noreferrer"
              aria-label={`Live Demo for ${title} (opens in a new tab)`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M14 3h7v7M21 3 10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
              </svg>
              Live Demo
            </a>
          )}
          <a className="button secondary project-repository" href={githubUrl}
            target="_blank" rel="noopener noreferrer"
            aria-label={`View on GitHub: ${title} (opens in a new tab)`}>
            <img src={githubMark} width="20" height="20" alt="" />
            View on GitHub
          </a>
        </div>
        <ProjectCaseStudy project={project} />
      </div>
    </article>
  )
}
