# Maxwell Tawiah — Personal Portfolio Website

This is a responsive personal portfolio website developed using React as part of the Web Technologies in Business course at Ural Federal University. The website presents my professional identity as a technology entrepreneur, Founder and CEO of MAXI TECHNOLOGY, educational background, professional experience, technical skills and academic projects.

## Assignment submission

- [GitHub repository](https://github.com/MaxiTechnology/Portfolio)
- [Live portfolio on Vercel](https://personalportfolio-nine-delta.vercel.app/)

## Project objectives

Build a React application with reusable components, React Router navigation, professional CSS styling, responsive layouts, and form state and validation. Use Git to track changes and GitHub to share the source for assessment.

## Website pages

| Page | Route | Purpose |
| --- | --- | --- |
| Home | `/` | Professional introduction and areas of interest |
| About Me | `/about` | Education, experience, entrepreneurship and skills |
| Projects | `/projects` | Academic and personal projects |
| CITY-DESK case study | `/projects/city-desk` | Resident portal, complaint prioritisation and development status |
| SUPPLIER-SMART DSS case study | `/projects/supplier-smart` | Dashboard, evaluation workflow, methods and development status |
| Personal Portfolio Website case study | `/projects/personal-portfolio` | Portfolio design, React components and deployment |
| Contact | `/contact` | Collaboration information and frontend contact form |

## Features

- The four main pages and three project case studies share a navigation bar and footer. Links switch pages through React Router, and a hamburger menu provides navigation on small screens.
- The homepage pairs a short introduction and portrait with three areas of expertise. Each project card describes its purpose, status and technologies, with a public demo or source link when available.
- CSS Grid and Flexbox adapt the layouts to the screen. Interactive elements have hover and keyboard focus styles, with reduced-motion support for transitions.
- The contact form validates the visitor's name, email and message, focuses the first invalid field, and preserves input for correction.

## Technologies

HTML5, CSS3, JavaScript with JSX, React, React DOM, React Router, Vite, npm and Git. Oxlint checks the JavaScript and JSX.

## Project structure

```text
public/
  favicon.svg                   MT browser tab icon
src/
  assets/                       Local graphics
  components/                   Shared navigation, cards and contact form
    Navbar.jsx, Footer.jsx, HighlightCard.jsx, ProjectCard.jsx, ContactForm.jsx
  pages/                        One component per route
    Home.jsx, About.jsx, Projects.jsx, ProjectCaseStudyPage.jsx, Contact.jsx
  data/
    profile.js, projects.js     Education, skills, experience and project details
  styles/
    global.css, components.css  Site-wide and reusable component styles
    home.css, about.css, projects.css, contact.css
  App.jsx                       Shared layout and routes
  main.jsx                      React entry point and browser router
index.html                      Page metadata and application entry
package.json, package-lock.json Scripts, dependencies and locked versions
vite.config.js                  Vite React integration
.oxlintrc.json                  Lint configuration
.gitignore                      Files excluded from version control
README.md                       Project and setup guide
```

## Prerequisites and installation

Install Node.js and npm. The project's Vite version supports Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or later. Git is needed to clone the repository.

To run a fresh copy locally, use the following commands.

```sh
git clone https://github.com/MaxiTechnology/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. It reloads the application as you edit. In Windows PowerShell, use `npm.cmd ci` and `npm.cmd run dev` if script execution is restricted. Press Ctrl+C to stop the server.

## Code checks and production build

```sh
npm run lint
npm run build
npm run preview
```

Lint checks the source for common mistakes. The build writes optimized files to `dist/`. Preview serves that build locally at the printed URL so you can test the result.

## Publishing the CV

Place the PDF approved for public download at `public/documents/Maxwell_Tawiah_CV.pdf`, then build and deploy. The About page shows **Download CV** when the file is present at build time.

## Contact form

React validates the name, email and message, then creates a prefilled email link. The visitor can edit the form, open the draft in their configured email app and send it there. The shared footer provides direct email and LinkedIn links alongside the other contact platforms. The form keeps entries in component state and requires no backend.

## Author

**Maxwell Tawiah**

Technopreneur

Master's Student — IT Innovations in Business, Ural Federal University

## Deployment

The [live portfolio](https://personalportfolio-nine-delta.vercel.app/) is deployed on Vercel. Vite uses the titles and descriptions in `src/data/pages.js` to build an HTML entry for each public route. Vercel serves that entry on a direct visit, so sharing services can read its metadata before React loads. React renders the page content and updates the metadata during navigation.

## Academic purpose

Developed as part of Homework Assignment 1 for the Web Technologies in Business course.
