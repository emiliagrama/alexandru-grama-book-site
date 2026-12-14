import '../styles/AboutAuthor.css'

export default function AboutAuthor() {
  return (
    <section id="autorul" className="about-author">
      <div className="container about-author__container">

        <div className="about-author__portrait">
        <img
            src="/images/alex.png"
            alt="Portret ilustrat al scriitorului Alexandru Grama"
            loading="lazy"
              width={697}
              height={639}
        />
        </div>

        <div className="about-author__content">
          <p className="section-eyebrow">
            Despre autor
          </p>

          <h2 className="about-author__title">
            Alexandru
            <em>Grama.</em>
          </h2>

          <div className="about-author__bio">
           <p>
            Proză confesivă, realism brutal și luciditate incomodă.
            Descoperă cărțile, manuscrisele și universul literar
            al scriitorului Alexandru Grama.
          </p>
          </div>
        </div>

      </div>
    </section>
  )
}