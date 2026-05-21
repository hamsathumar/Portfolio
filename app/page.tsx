import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { SoftSkills } from '@/components/sections/SoftSkills'
import { Education } from '@/components/sections/Education'
import { Projects } from '@/components/sections/Projects'
import { CurrentlyLearning } from '@/components/sections/CurrentlyLearning'
import { Contact } from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <SoftSkills />
        <Education />
        <Projects />
        <CurrentlyLearning />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
