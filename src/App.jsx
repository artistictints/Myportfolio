import Nav from './components/Nav'
import Hero from './components/Hero'
import RecruiterStrip from './components/RecruiterStrip'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import BeyondCode from './components/BeyondCode'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'
import './sections.css'
import './sections2.css'
import './sections3.css'
import './extras.css'

function App() {
  return (
    <div className="app">
      <Nav />
      <main id="main">
        <Hero />
        <RecruiterStrip />
        <Skills />
        <Projects />
        <Experience />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
