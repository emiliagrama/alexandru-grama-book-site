import  Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import Hero from './sections/Hero'
import AboutBook from './sections/AboutBook'
import Journal from './sections/Journal'
import Order from './sections/Order'
export default function App() {
  return (
  <>
  <Navbar />
    <main>
      <Hero />
      <AboutBook />
      <Journal />
      <Order />
    </main>
    <BackToTop />
  </>
)

}