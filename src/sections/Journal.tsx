import { useState } from 'react'
import { articles } from '../data/journal'
import '../styles/Journal.css'

export default function Journal() {
  const [activeId, setActiveId] = useState<number | null>(null)

  return (
    <section id="jurnal" className="journal">
      <div className="container">

        <div className="journal__heading">
          <p className="section-eyebrow">Jurnal</p>

          <h2 className="journal__title">
            Dincolo de
            <em>paginile cărții.</em>
          </h2>

          <p className="journal__description">
            Gânduri, observații și alte rânduri.
          </p>
        </div>

        <div className="journal__articles">
          {articles.map((article, index) => {
            const isOpen = activeId === article.id

            return (
              <article
                key={article.id}
                className="journal__article"
              >
                <button
                  type="button"
                  className="journal__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`article-${article.id}`}
                  onClick={() =>
                    setActiveId(isOpen ? null : article.id)
                  }
                >
                  <span className="journal__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="journal__preview">
                    <time dateTime={article.date}>
                      {new Date(article.date).toLocaleDateString(
                        'ro-RO',
                        {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          timeZone: 'UTC'
                        }
                      )}
                    </time>

                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                                        
                    <span className="journal__read-more">
                    {isOpen ? 'Restrânge textul' : 'Citește mai mult'}
                    </span>
                  </div>

                </button>

                <div
                  id={`article-${article.id}`}
                  className="journal__content"
                  hidden={!isOpen}
                >
                  <p>{article.content}</p>
                </div>
              </article>
            )
          })}
        </div>

      </div>
    </section>
  )
}