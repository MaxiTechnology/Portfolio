import githubMark from '../assets/github-mark.svg'

export default function ProjectActions({ project }) {
  return (
    <div className="project-actions">
      {project.demoUrl && (
        <a className="button primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer"
          aria-label={`Live Demo for ${project.title} (opens in a new tab)`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M14 3h7v7M21 3 10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
          </svg>
          Live Demo
        </a>
      )}
      <a className="button secondary project-repository" href={project.githubUrl} target="_blank" rel="noopener noreferrer"
        aria-label={`View on GitHub: ${project.title} (opens in a new tab)`}>
        <img src={githubMark} width="20" height="20" alt="" />
        View on GitHub
      </a>
    </div>
  )
}
