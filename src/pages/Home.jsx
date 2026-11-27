import Hero from '../components/Hero'
import Companies from '../components/Companies'
import Healthcare from '../components/Healthcare'
import Agents from '../components/Agents'
import Projects from '../components/Projects'
import Testimonials from '../components/Testimonials'
import Process from '../components/Process'
import About from '../components/About'
import Expertise from '../components/Expertise'
import Section3D from '../components/ui/Section3D'
import SideNav from '../components/ui/SideNav'
import SEO from '../components/seo/SEO'
import { homeSchema } from '../components/seo/schemas'

export default function Home() {
  return (
    <>
      <SEO
        title="Jahanzaib Javed | Healthcare AI Voice Developer, EMR/EHR and HIPAA"
        description="Healthcare AI voice developer building HIPAA-compliant voice and chat agents and EMR/EHR integrations with Next.js, React, Node.js, Python and Rails. 7+ years of experience."
        path="/"
        jsonLd={homeSchema()}
      />
      <SideNav />
      <Section3D id="hero" flat><Hero /></Section3D>
      <Section3D id="proof"><Companies darkMode /></Section3D>
      <Section3D id="healthcare"><Healthcare /></Section3D>
      <Section3D id="agents"><Agents /></Section3D>
      <Section3D id="projects"><Projects darkMode /></Section3D>
      <Section3D id="testimonials"><Testimonials darkMode /></Section3D>
      <Section3D id="expertise"><Expertise darkMode /></Section3D>
      <Section3D id="process"><Process darkMode /></Section3D>
      <Section3D id="about"><About darkMode /></Section3D>
    </>
  )
}
