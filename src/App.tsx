import  Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import Hero from './sections/Hero'
import Quotes from './sections/Quotes'
import Order from './sections/Order'
export default function App() {
  return (
  <>
  <Navbar />
    <main>
      <Hero />
      <Quotes />
      <Order />
    </main>
    <BackToTop />
  </>
)

}