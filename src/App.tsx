import Hero from './sections/Hero'
import Marquee from './sections/Marquee'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'
export default function App() {
  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <Hero /><Marquee /><About /><Services /><Projects /><Education /><Contact />
    </main>
  )
}
