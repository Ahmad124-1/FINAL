import Navbar from '@/components/navigation/Navbar'
import Hero from '@/components/hero/Hero'
import About from '@/components/about/About'
import Experience from '@/components/experience/Experience'
import Skills from '@/components/skills/Skills'
import Projects from '@/components/projects/Projects'
import Education from '@/components/education/Education'
import Contact from '@/components/contact/Contact'
import Footer from '@/components/footer/Footer'

export default function App() {
  return (
    <main className="relative w-full overflow-x-clip bg-[#050505] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
