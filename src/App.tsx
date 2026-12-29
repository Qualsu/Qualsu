import Footer from './_components/pages/footer'
import Heading from './_components/pages/heading'
import Navbar from './_components/navbar'
import QualID from './_components/pages/qualid'
import Notter from './_components/pages/notter'
import QualCloud from './_components/pages/qualcloud'
import Shrtl from './_components/pages/shrtl'
import InAPI from './_components/pages/inapi'
import InSDL from './_components/pages/insdl'
import Omi from './_components/pages/omi'
import Status from './_components/pages/status'
import SectionNavigation from './_components/section-navigation'

export default function App() {
  return (
    <>
      <Navbar/>
      <SectionNavigation/>
      <div id="slide-viewport" className="h-dvh snap-y snap-mandatory overflow-hidden overscroll-none scroll-smooth touch-pan-x touch-pinch-zoom motion-reduce:scroll-auto">
        <main>
          <Heading/>
          <QualID/>
          <Notter/>
          <QualCloud/>
          <Shrtl/>
          <InAPI/>
          <InSDL/>
          <Omi/>
          <Status/>
        </main>
        <Footer/>
      </div>
    </>
  )
}
