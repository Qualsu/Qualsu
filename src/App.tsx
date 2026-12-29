import Footer from './_components/footer'
import Heading from './_components/heading'
import Navbar from './_components/navbar'
import QualID from './_components/qualid'
import Notter from './_components/notter'

export default function App() {
  return (
    <>
      <Navbar/>
      <main>
        <Heading/>
        <QualID/>
        <Notter/>
      </main>
      <Footer/>
    </>
  )
}
