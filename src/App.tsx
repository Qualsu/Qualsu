import Footer from './_components/footer'
import Heading from './_components/heading'
import Navbar from './_components/navbar'
import QualID from './_components/qualid'
import Notter from './_components/notter'
import QualCloud from './_components/qualcloud'
import Shrtl from './_components/shrtl'
import InAPI from './_components/inapi'
import InSDL from './_components/insdl'
import Omi from './_components/omi'
import Status from './_components/status'

export default function App() {
  return (
    <>
      <Navbar/>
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
    </>
  )
}
