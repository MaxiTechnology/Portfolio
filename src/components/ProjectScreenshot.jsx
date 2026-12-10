import { useRef } from 'react'

export default function ProjectScreenshot({ project }) {
  const dialog = useRef(null)

  // The browser keeps keyboard focus inside the open dialog and handles Escape.
  return (
    <>
      <button className="screenshot-preview" type="button" aria-haspopup="dialog"
        aria-label={`Enlarge screenshot of ${project.title}`} onClick={() => dialog.current.showModal()}>
        <img src={project.screenshot} alt={project.screenshotAlt} width="1280" height="800" loading="lazy" />
        <span aria-hidden="true">⤢</span>
      </button>
      <dialog className="screenshot-dialog" ref={dialog} aria-label={`Screenshot of ${project.title}`}>
        <div className="screenshot-toolbar">
          <strong>{project.title}</strong>
          <button type="button" className="button secondary" onClick={() => dialog.current.close()}>Close</button>
        </div>
        <img src={project.screenshot} alt={project.screenshotAlt} width="1280" height="800" loading="lazy" />
      </dialog>
    </>
  )
}
