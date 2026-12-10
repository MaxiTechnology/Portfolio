export const caseStudies = {
  'civic-desk': [
    {
      heading: 'Project overview',
      text: 'Residents can report service problems and track a case. Officers review reports, assess their priority and record how each case was resolved.',
    },
    {
      heading: 'Problem statement',
      text: 'Two residents may report the same fault, while a newer report may describe a greater safety risk. Arrival order alone gives an officer little basis for deciding which case to review first.',
    },
    {
      heading: 'Project objective',
      text: 'Give officers a consistent way to compare reports and show residents how to follow the progress of their own case.',
    },
    {
      heading: 'Implemented solution',
      text: 'Residents choose a service category when reporting an issue. Officers verify the information before the system calculates a priority recommendation.',
    },
    {
      heading: 'Key features',
      text: 'Private case tracking, an evidence and map view, a case activity log and a recorded reason for accepting or overriding a priority recommendation.',
    },
    {
      heading: 'Methodology and technologies',
      text: 'The React interface uses Leaflet for maps and Cloudflare D1 for case records. The score combines public safety, seriousness, population affected, service impact and waiting time. Officers can inspect each criterion’s contribution.',
    },
    {
      heading: 'Current results and development status',
      text: 'The working prototype supports complaint tracking and explainable manual scoring. Cases with missing evidence stay pending. The published version has no connected AI analysis provider.',
    },
    {
      heading: 'Future improvements',
      text: 'A future evaluation could test duplicate-report suggestions and AI-assisted classification against officer judgements before either influences the queue.',
    },
  ],
  'supplier-smart': [
    {
      heading: 'Project overview',
      text: 'Individuals and teams can use the Working MVP to compare suppliers, explore trade-offs and record a final choice.',
    },
    {
      heading: 'Problem statement',
      text: 'A low price can come with a longer delivery time or lower quality. Comparing offers fairly requires a way to distinguish mandatory requirements from preferences.',
    },
    {
      heading: 'Project objective',
      text: 'Make the selection criteria, their relative importance and the final reasoning visible to everyone reviewing the decision.',
    },
    {
      heading: 'Implemented solution',
      text: 'Reviewers create a project, register suppliers, define criteria and check eligibility. They then score eligible options and review the resulting ranking.',
    },
    {
      heading: 'Key features',
      text: 'Manual, AHP and AI-assisted weighting, supplier evidence, scenario comparison, sensitivity previews, saved decisions and PDF reports.',
    },
    {
      heading: 'Methodology and technologies',
      text: 'The React and TypeScript interface connects to a Python FastAPI service and PostgreSQL. TOPSIS compares weighted scores with the best and worst values for each criterion. Reviewers can change weights to see whether the leading option changes.',
    },
    {
      heading: 'Current results and development status',
      text: 'The Working MVP supports the workflow from supplier entry to a saved decision. An authorised user signs in to the hosted workspace. The ranking informs the reviewer’s final choice.',
    },
    {
      heading: 'Future improvements',
      text: 'Future work identified in the project roadmap includes observed user trials and rehearsing deployment recovery with a separate test database.',
    },
  ],
  'portfolio': [
    {
      heading: 'Project overview',
      text: 'This portfolio brings my professional background, technology interests and academic projects together under my own name.',
    },
    {
      heading: 'Problem statement',
      text: 'A résumé gives a reader my background, but offers limited space to explore a working application or understand a project decision.',
    },
    {
      heading: 'Project objective',
      text: 'Give employers and potential collaborators a direct path from my introduction to project evidence and a way to contact me.',
    },
    {
      heading: 'Implemented solution',
      text: 'Four React Router pages share navigation and a footer. The Projects page pairs source links with live applications, screenshots and these case studies.',
    },
    {
      heading: 'Key features',
      text: 'Responsive layouts, keyboard-accessible controls, seven expandable collaboration areas, and a contact form that prepares an email draft.',
    },
    {
      heading: 'Methodology and technologies',
      text: 'React components render project data into consistent cards. CSS Grid and Flexbox adapt them to the screen. GitHub tracks the source, Vite builds the site and Vercel hosts the result.',
    },
    {
      heading: 'Current results and development status',
      text: 'The site is live. Visitors can open each page directly, browse the examples and prepare a message to review and send in their own email app.',
    },
    {
      heading: 'Future improvements',
      text: 'Future revisions can add evidence from completed projects and refresh the screenshots as the applications develop.',
    },
  ],
}
