import  Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import Hero from './sections/Hero'
import AboutBook from './sections/AboutBook'
import AboutAuthor from './sections/AboutAuthor'
import Drafturi from './sections/Drafturi'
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
        <Drafturi />
        <Order />
      </main>
      <Footer />      
      <BackToTop />
    </>
  )
}