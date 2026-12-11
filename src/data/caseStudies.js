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
  'supplier-smart': {
    overview: 'Individuals and teams can use the Working MVP to compare suppliers, explore trade-offs and record a final choice. Each project has its own suppliers, requirements and evaluation criteria.',
    problem: 'A lower price can come with a longer delivery time, lower quality or less reliable service. Reviewers need to distinguish requirements every supplier must meet from preferences they can weigh against each other.',
    objectives: 'Give every eligible supplier the same evaluation criteria. Make the importance of each criterion and the reasons for the final choice visible to everyone reviewing the decision.',
    solution: 'A reviewer creates a project, registers suppliers, defines criteria and checks eligibility. The team approves weights and enters measurements for each eligible supplier. An authorised reviewer then inspects the ranking, tests alternatives and records a decision.',
    features: [
      'Manage supplier records and attach supporting evidence.',
      'Define custom criteria, mandatory checks and units of measurement.',
      'Review the TOPSIS ranking and the calculation behind each score.',
      'Test sensitivity to changes in weights and save named scenarios for comparison.',
      'Review decision explanations, select an alternative with a reason or defer the decision.',
      'Record the final choice and export the saved decision as a PDF report.',
    ],
    methods: [
      { name: 'Manual weighting', text: 'Reviewers assign percentages to express how much each criterion matters. The approved weights total 100%.' },
      { name: 'Analytic Hierarchy Process (AHP)', text: 'Reviewers compare criteria two at a time. AHP derives weights from those comparisons and checks how consistently the judgements fit together.' },
      { name: 'AI-assisted weighting', text: 'With the AI service configured, a reviewer can request suggested weights and explanations, edit the suggestions and approve the final values.' },
      { name: 'TOPSIS supplier ranking', text: 'TOPSIS puts measurements on a common scale and applies the approved weights. It ranks suppliers by how close they are to the ideal combination of results and how far they are from the least favourable combination.' },
    ],
    status: 'The Working MVP supports the workflow from supplier entry to a saved decision. An authorised user signs in to the hosted workspace. The ranking informs the reviewer’s final choice.',
    future: 'Future work identified in the project roadmap includes observed user trials and rehearsing deployment recovery with a separate test database.',
  },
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
