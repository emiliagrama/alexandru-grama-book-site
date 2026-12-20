import { useState } from 'react'
import { articles } from '../data/drafturi'
import '../styles/Drafturi.css'

export default function Drafturi() {
  const [activeId, setActiveId] = useState<number | null>(null)

  return (
    <section id="drafturi" className="drafturi">
      <div className="container">

        <div className="drafturi__heading">
          <p className="section-eyebrow">Ciorne</p>

          <h2 className="drafturi__title">
            Dincolo de
            <em>paginile cărții.</em>
          </h2>

          <p className="drafturi__description">
            Gânduri, observații și alte rânduri.
          </p>
        </div>

        <div className="drafturi__articles">
          {articles.map((article, index) => {
            const isOpen = activeId === article.id

            return (
              <article
                key={article.id}
                className="drafturi__article"
              >
                <button
                  type="button"
                  className="drafturi__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`article-${article.id}`}
                  onClick={(event) => {
                    const trigger = event.currentTarget

                    setActiveId(isOpen ? null : article.id)

                    if (!isOpen && activeId !== null) {
                      requestAnimationFrame(() => {
                        trigger.scrollIntoView({
                          behavior: 'instant',
                          block: 'start'
                        })
                      })
                    }
                  }}
                >
                  <span className="drafturi__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="drafturi__preview">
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

                    <span className="drafturi__article-title">
                      {article.title}
                    </span>

                    <span className="drafturi__excerpt">
                      {article.excerpt}
                    </span>
                                        
                    <span className="drafturi__read-more">
                    {isOpen ? 'Restrânge textul' : 'Citește mai mult'}
                    </span>
                  </span>
                </button>

                <div
                  id={`article-${article.id}`}
                  className="drafturi__content"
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