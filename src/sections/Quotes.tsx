import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Quotes.css'

gsap.registerPlugin(ScrollTrigger)

const fragments = [
  {
    id: 1,
    text: 'Apusul e la fel de frumos ca răsăritul, dar important e să nu plouă între ele și să fie senin. Atât.',
  },
  {
    id: 2,
    text: 'Sunt omul pe care l-am ignorat ani de zile, sunt ordinarul escroc pe care l-am evitat, l-am ascuns, l-am văzut mișel și fără chef de a trăi în socialul care se manifestă naiv cu imaginea goală a minciunii unei umbre de coerență.',
  },
  {
    id: 3,
    text: 'Mi-ar fi placut să știe iubi femeia asta, mi-ar fi plăcut tare mult, și poate că ar fi știut dacă aș fi fost mai atent cu arcurile ei cerebrale dar nu sunt atent.',
  },
  {
    id: 4,
    text: 'Nimeni nu poate, nici nu a putut să îmi ofere ceva, pentru că deja le am pe toate. Întotdeauna au fost ale mele, plâng pentru că le-am ignorat și râd pentru că nu am renunțat la ele. Sunt averea clipelor pe care nu o voi mai evita în detrimentul trăirilor efemere. Sunt un bețiv lucid în terenul ăsta olfactiv cu nuanță de abanos, e tot ce îmi doresc în această noapte.',
  },
]

export default function Quotes() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current

    if (!section || !track) return

    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 901px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)',
      () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - section.clientWidth)

        if (getDistance() === 0) return

        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        })
      },
      section
    )

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="quotes"
      aria-labelledby="fragments-title"
    >
      <div ref={trackRef} className="quotes__track">

        <div className="quote-card--intro">
          <p className="section-eyebrow section-eyebrow--light">
            Fragmente
          </p>

          <h2 id="fragments-title" className="quote-card__title">
            Câteva linii
            <em>care nu vin cuminți.</em>
          </h2>
        </div>

        {fragments.map((fragment, index) => (
          <article
            key={fragment.id}
            className={`quote-card ${
              index % 2 !== 0 ? 'quote-card--accent' : ''
            }`}
          >
            <div className="quote-card__header">
              <span>Fragment</span>
              <span>
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(fragments.length).padStart(2, '0')}
              </span>
            </div>

            <span className="quote-card__mark" aria-hidden="true">
              “
            </span>

            <blockquote className="quote-card__text">
              {fragment.text}
            </blockquote>

            <div className="quote-card__footer">
              Alexandru Grama
            </div>
          </article>
        ))}

      </div>
    </section>
  )
}