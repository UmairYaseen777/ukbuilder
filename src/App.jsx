import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Project from './components/Project.jsx'
import Properties from './components/Properties.jsx'
import About from './components/About.jsx'
import Quality from './components/Quality.jsx'
import CombineStrengths from './components/CombineStrengths.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Project />
      <Properties />
      <About />
      <Quality />
      <CombineStrengths />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}
