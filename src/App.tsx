import  Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import Hero from './sections/Hero'
import AboutBook from './sections/AboutBook'
import AboutAuthor from './sections/AboutAuthor'
import Journal from './sections/Journal'
import Order from './sections/Order'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
    <Navbar />
      <main>
        <Hero />
        <AboutBook />
        <AboutAuthor />
        <Journal />
        <Order />
      </main>
      <Footer />      
      <BackToTop />
    </>
  )
}