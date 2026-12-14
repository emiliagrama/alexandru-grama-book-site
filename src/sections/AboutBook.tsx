import { useState } from 'react'
import Quotes from './Quotes'
import '../styles/AboutBook.css'

export default function AboutBook() {
  const [isExpanded, setIsExpanded] = useState(false)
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
              Cur<img
                src="/images/book-symbol.svg"
                alt="v"
                className="book-symbol"
                width={48}
                height={110}
              />a de pe Biruinței
            </h2>
          </div>

          <div className="about-book__content">

           <div className="about-book__analysis">
              <h3> Punctele forte ale cărții</h3>

              <p>
                Manuscrisul se remarcă printr-o serie de elemente de
                originalitate, stil și construcție care îi conferă o
                identitate literară puternică, plasându-l în zona prozei
                confesive de factură naturalistă și existențialistă.
              </p>
              <button
                type="button"
                className="about-book__toggle"
                aria-expanded={isExpanded}
                aria-controls="literary-analysis"
                onClick={() => setIsExpanded(prev => !prev)}
              >
                {isExpanded ? 'Citește mai puțin' : 'Citește mai mult'}
                <span aria-hidden="true">
                  {isExpanded ? '↑' : '↓'}
                </span>
              </button>
              <div
                id="literary-analysis"
                className="about-book__analysis-grid"
                hidden={!isExpanded}
              >
                <article className="about-book__analysis-item">
                  <h4>A. Autenticitatea vocii narative și asumarea radicală</h4>

                  <p>
                    Cel mai mare atu al operei este vocea
                    personajului-narator, Albano. Autorul construiește un
                    monolog interior și o confesiune brutal de sinceră,
                    lipsită de filtre sociale sau corectitudine politică.
                    Încă din „Nota editorului” se specifică clar că volumul
                    nu își propune să cosmetizeze sau să ofere un exercițiu
                    de confort colectiv, ci să exploreze adevăruri incomode.
                    Albano își asumă statutul de proscris, bețiv și cinic,
                    oferind cititorului o experiență directă, „fără
                    menajamente”. Această onestitate viscerală creează o
                    legătură imediată de fascinație (sau respingere
                    conștientă) cu cititorul.
                  </p>
                </article>

                <article className="about-book__analysis-item">
                  <h4>B. Filiația stilistică și culturală bine integrată</h4>

                  <p>
                    Textul nu ascunde, ci își valorifică influențele
                    literare și filozofice. Meta-textualitatea este vizibilă
                    prin referințele directe la Charles Bukowski (onestitatea
                    incomodă, viața trăită între exces și luciditate) , dar
                    și la filosofia existențialistă a lui Jean-Paul Sartre
                    sau Søren Kierkegaard. Această juxtapunere între
                    „mizeria” cotidiană a cârciumelor și meditația profundă
                    pe marginea conceptelor de libertate sau morală
                    individuală oferă textului o adâncime intelectuală
                    neașteptată. Citatul din Goethe („Poezie și Adevăr”) de
                    la începutul operei fixează perfect cadrul: scrierea
                    ca o spovedanie eliberatoare.
                  </p>
                </article>

                <article className="about-book__analysis-item">
                  <h4>C. Abilitatea de a surprinde dinamica absurdului cotidian</h4>

                  <p>
                    Cartea excelează în satira societății contemporane și a
                    mecanismelor sale rigide. Fie că este vorba despre
                    birocrația absurdă necesară pentru organizarea unui
                    simplu concert , ipocrizia din piețele agroalimentare
                    sau explozia fenomenului de „dezvoltare personală”
                    (pe care naratorul îl consideră o formă de îndobitocire
                    și marketing sclavagist) , Alexandru Grama radiografiază
                    cu precizie cinismul și falsitatea lumii moderne.
                  </p>
                </article>

                <article className="about-book__analysis-item">
                  <h4>D. Tensiunea psihologică și jocurile de putere în relații</h4>

                  <p>
                    Relațiile descrise nu sunt simple interacțiuni erotice,
                    ci adevărate câmpuri de bătălie psihologică. Relația
                    cu Camelia (doamna profesoară de fizică) este construită
                    pe o axă subtilă de atracție, respingere, paranoia și
                    răzbunare. Conflictul central nu este erotismul în sine,
                    ci „diferența de privire” și incapacitatea de a negocia
                    codurile morale personale în fața dorinței. Alternanța
                    dintre Timea, Tunde, Amanda și Bianca oferă un tablou
                    complex al modului în care ego-ul masculin reacționează
                    la trădare, control și vulnerabilitate.
                  </p>
                </article>
              </div>
            </div>

            <a href="#order" className="about-book__cta">
              Comandă cartea
              <span aria-hidden="true">↗</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}