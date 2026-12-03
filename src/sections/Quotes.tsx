import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/quotes.css'

gsap.registerPlugin(ScrollTrigger)

export default function Quotes() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)

useEffect(() => {
  const ctx = gsap.context(() => {
    if (!sectionRef.current || !trackRef.current) return

    const horizontalTween = gsap.to(trackRef.current, {
      x: () => -(trackRef.current!.scrollWidth - window.innerWidth + 160),
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${trackRef.current!.scrollWidth}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
      },
    })

    gsap.utils.toArray<HTMLElement>('.quote-card').forEach((card, index) => {
      gsap.fromTo(
        card,
        { autoAlpha: 0, y: 50 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: index * 0.06,
          scrollTrigger: {
            trigger: card,
            containerAnimation: horizontalTween,
            start: 'left 85%',
            end: 'left 60%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, sectionRef)

  return () => ctx.revert()
}, [])

  return (
    <section ref={sectionRef} className="quotes" aria-label="Fragmente din carte">
      <div ref={trackRef} className="quotes__track">
        <article className="quote-card quote-card--intro">
          <p className="quote-card__eyebrow">Fragmente</p>
          <h2 className="quote-card__title">Câteva linii care nu vin cuminți.</h2>
        </article>

        <article className="quote-card">
          <p className="quote-card__text">
            „Apusul e la fel de frumos ca răsăritul, dar important e să nu plouă între ele și să fie senin. Atât.””
          </p>
        </article>

        <article className="quote-card quote-card--accent">
          <p className="quote-card__text">
            „Sunt omul pe care l-am ignorat ani de zile, sunt ordinarul escroc pe care l-am evitat, l-am ascuns, l-am văzut mișel și fără chef de a trăi în socialul care se manifestă naiv cu imaginea goală a minciunii unei umbre de coerență.”
          </p>
        </article>

        <article className="quote-card">
          <p className="quote-card__text">
            „Mi-ar fi placut să știe iubi femeia asta, mi-ar fi plăcut tare mult, și poate că ar fi știut dacă aș fi fost mai atent cu arcurile ei cerebrale dar nu sunt atent.”
          </p>
        </article>

                <article className="quote-card quote-card--accent">
          <p className="quote-card__text">
            „Nimeni nu poate, nici nu a putut să îmi ofere ceva, pentru că deja le am pe toate. Întotdeauna au fost ale mele, plâng pentru că le-am ignorat și râd pentru că nu am renunțat la ele. Sunt averea clipelor pe care nu o voi mai evita în detrimentul trăirilor efemere. Sunt un bețiv lucid în terenul ăsta olfactiv cu nuanță de abanos, e tot ce îmi doresc în această noapte.”
          </p>
        </article>
      </div>
    </section>
  )
}