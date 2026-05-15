import About from './About.jsx'
import Skills from './Skills.jsx'
import Projects from './Projects.jsx'
import Contact from './Contact.jsx'
import { ThemeProvider } from './ThemeContext.jsx'

function App() {
  return (
    <ThemeProvider>
      <About />
      <Skills />
      <Projects />
      <Contact />
    </ThemeProvider>
  )
}

export default App
