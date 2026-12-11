import Quotes from './Quotes'
import '../styles/AboutBook.css'

export default function AboutBook() {
  return (
    <section id="cartea" className="about-book">
      <Quotes />

      <div className="about-book__synopsis">
        <div className="container about-book__container">

          <div className="about-book__heading">
            <p className="section-eyebrow section-eyebrow--light">
              Despre carte
            </p>

            <h2 className="about-book__title">
              Curびa de pe
              <em>Biruinței.</em>
            </h2>
          </div>

          <div className="about-book__content">
            <p>
              Descrierea cărții va fi disponibilă în curând.
            </p>

            <a href="#comanda" className="about-book__cta">
              Comandă cartea
              <span aria-hidden="true">↗</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}