import { ScrollProgress } from './components/ui/ScrollProgress'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { Stats } from './components/sections/Stats'
import { Brief } from './components/sections/Brief'
import { Timeline } from './components/sections/Timeline'
import { Prizes } from './components/sections/Prizes'
import { Rules } from './components/sections/Rules'
import { FAQ } from './components/sections/FAQ'
import { Voices } from './components/sections/Voices'
import { Navbar } from './components/layout/Navbar'

export default function App() {
  return (
    <div className="min-h-dvh">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Brief />
        <Timeline />
        <Prizes />
        <Rules />
        <Voices />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
