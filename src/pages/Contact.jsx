import { useState } from 'react'
import ContactForm from '../components/ContactForm.jsx'
import '../styles/contact.css'

const collaborationInterests = [
  {
    title: 'Technology Entrepreneurship',
    description: 'We could test a digital product idea by speaking with potential customers and using their feedback to plan a first release.',
  },
  {
    title: 'Business and Technology Innovation',
    description: 'We could map a business process, identify where work slows down and test a change, such as replacing a manual approval step with a digital one.',
  },
  {
    title: 'Financial Technology',
    description: 'I’m interested in how digital payments and financial automation can make everyday transactions easier. A collaboration could explore ways for small businesses to reconcile payments.',
  },
  {
    title: 'Data & Business Analytics',
    description: 'We could turn a business question into a dashboard or report, using data analysis and visualisation to help a team decide what to do next.',
  },
  {
    title: 'Artificial Intelligence and Decision Support Systems',
    description: 'We could explore how AI and weighted criteria help people compare options, understand a recommendation and make their own decision.',
  },
  {
    title: 'Software and Web Development',
    description: 'We could build a web application around a practical task and test it with the people who will use it.',
  },
  {
    title: 'Professional Networking',
    description: 'I welcome conversations with students, researchers and practitioners to exchange lessons from projects and find opportunities to work together.',
  },
]

export default function Contact() {
  const [openArea, setOpenArea] = useState(null)

  // Store one title at a time. Selecting it again closes the description.
  function toggleArea(title) {
    setOpenArea(openArea === title ? null : title)
  }

  return (
    <div className="contact-layout">
      <header className="contact-intro">
        <h1>Contact Me</h1>
        <p className="page-subtitle">Have a project in mind?</p>
        <p>I welcome questions about my work and ideas for collaboration. Use the form to prepare a message or connect through one of the platforms below.</p>
      </header>
      <ContactForm />
      <section className="collaboration">
        <h2>Areas of collaboration</h2>
        <ul className="collaboration-list">
          {collaborationInterests.map((area, index) => {
            const isOpen = openArea === area.title
            const panelId = `collaboration-panel-${index}`

            return (
              <li key={area.title}>
                <button type="button" aria-expanded={isOpen} aria-controls={panelId}
                  onClick={() => toggleArea(area.title)}>
                  {area.title}
                  <span className="collaboration-chevron" aria-hidden="true" />
                </button>
                <div id={panelId}>
                  {isOpen && <p>{area.description}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
