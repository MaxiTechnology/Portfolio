import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import ProjectCaseStudyPage from './pages/ProjectCaseStudyPage.jsx'
import Contact from './pages/Contact.jsx'
import { pages, siteUrl } from './data/pages.js'

export default function App() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const mainContent = useRef(null)

  // Keep the tab title and sharing metadata in sync during in-app navigation.
  useEffect(() => {
    const route = pathname.replace(/\/$/, '') || '/'
    const page = pages[route]
    if (!page) return
    document.title = page.title
    document.querySelector('meta[name="description"]').content = page.description
    document.querySelector('meta[property="og:title"]').content = page.title
    document.querySelector('meta[property="og:description"]').content = page.description
    document.querySelector('meta[property="og:url"]').content = siteUrl + route
    document.querySelector('link[rel="canonical"]').href = siteUrl + route
  }, [pathname])

  // Start a new page at its heading. Leave history navigation to the browser.
  useEffect(() => {
    if (navigationType === 'PUSH') {
      mainContent.current.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [pathname, navigationType])

  // Only the content inside Routes changes when a visitor follows a link.
  return (
    <>
      <Navbar />
      <main className="container" ref={mainContent} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/city-desk" element={<ProjectCaseStudyPage projectId="civic-desk" />} />
          <Route path="/projects/supplier-smart" element={<ProjectCaseStudyPage projectId="supplier-smart" />} />
          <Route path="/projects/personal-portfolio" element={<ProjectCaseStudyPage projectId="portfolio" />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
