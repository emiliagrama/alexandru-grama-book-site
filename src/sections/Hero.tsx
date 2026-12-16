import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import '../styles/Hero.css'

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null)
  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const bookTitleRef = useRef<HTMLParagraphElement | null>(null)
  const subtitleRef = useRef<HTMLParagraphElement | null>(null)
  const ctaRef = useRef<HTMLDivElement | null>(null)
  const bookWrapRef = useRef<HTMLDivElement | null>(null)
  const bookRef = useRef<HTMLButtonElement | null>(null)
  const glowRef = useRef<HTMLDivElement | null>(null)

  const coverRef = useRef<HTMLDivElement | null>(null)
  const revealPageRef = useRef<HTMLDivElement | null>(null)
  const revealTextRef = useRef<HTMLDivElement | null>(null)

  const floatTweenRef = useRef<gsap.core.Tween | null>(null)
  const glowTweenRef = useRef<gsap.core.Tween | null>(null)
  const openTlRef = useRef<gsap.core.Timeline | null>(null)

  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(
        [
          eyebrowRef.current,
          titleRef.current,
          bookTitleRef.current,
          subtitleRef.current,
          ctaRef.current,
          bookWrapRef.current,
        ],
        {
          autoAlpha: 0,
          y: 24,
        }
      )

      gsap.set(glowRef.current, {
        autoAlpha: 0,
        scale: 0.86,
      })

      gsap.set(bookRef.current, {
        rotate: -8,
        y: 0,
        transformPerspective: 1600,
      })

      gsap.set(coverRef.current, {
        rotateY: 0,
        transformOrigin: 'left center',
        z: 6,
      })

      gsap.set(revealPageRef.current, {
        x: 0,
        y: 0,
        rotate: 0,
        autoAlpha: 0,
      })

      gsap.set(revealTextRef.current, {
        autoAlpha: 0,
        y: 10,
      })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to(glowRef.current, {
        autoAlpha: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power2.out',
      })
        .to(
          eyebrowRef.current,
          { autoAlpha: 1, y: 0, duration: 0.7 },
          0.1
        )
        .to(
          titleRef.current,
          { autoAlpha: 1, y: 0, duration: 0.9 },
          0.2
        )
        .to(
          bookTitleRef.current,
          { autoAlpha: 1, y: 0, duration: 0.75 },
          0.3
        )
        .to(
          subtitleRef.current,
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.42
        )
        .to(
          ctaRef.current,
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.55
        )
        .to(
          bookWrapRef.current,
          { autoAlpha: 1, y: 0, duration: 1 },
          0.25
        )

      floatTweenRef.current = gsap.to(bookRef.current, {
        y: -12,
        rotate: -6,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      glowTweenRef.current = gsap.to(glowRef.current, {
        scale: 1.06,
        opacity: 0.9,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      openTlRef.current = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.inOut' },
      })

      openTlRef.current
        .to(
          bookRef.current,
          {
            rotate: -2,
            y: -4,
            duration: 0.45,
          },
          0
        )
        .to(
          coverRef.current,
          {
            rotateY: -110,
            duration: 0.9,
            ease: 'power2.inOut',
          },
          0
        )
        .to(
          revealPageRef.current,
          {
            autoAlpha: 1,
            x: () => Math.min(92, window.innerWidth * 0.045),
            y: -16,
            rotate: -4,
            duration: 0.82,
            ease: 'power3.out',
          },
          0.2
        )
        .to(
          revealTextRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
          },
          0.62
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  function toggleBook() {
    if (!openTlRef.current) return
    if (openTlRef.current.isActive()) return

    if (!isOpen) {
      floatTweenRef.current?.pause()
      glowTweenRef.current?.pause()
      openTlRef.current.play()
      setIsOpen(true)
    } else {
      openTlRef.current.reverse()
      openTlRef.current.eventCallback('onReverseComplete', () => {
        floatTweenRef.current?.resume()
        glowTweenRef.current?.resume()
      })
      setIsOpen(false)
    }
  }

  useEffect(() => {
  function handleClickOutside(e: MouseEvent) {
    if (!bookRef.current || !isOpen || !openTlRef.current) return

    const target = e.target as Node

    if (!bookRef.current.contains(target)) {
      if (openTlRef.current.isActive()) return

      openTlRef.current.reverse()
      openTlRef.current.eventCallback('onReverseComplete', () => {
        floatTweenRef.current?.resume()
        glowTweenRef.current?.resume()
      })
      setIsOpen(false)
    }
  }

  document.addEventListener('mousedown', handleClickOutside)

  return () => {
    document.removeEventListener('mousedown', handleClickOutside)
  }
}, [isOpen])

  return (
    <section id="acasa" ref={sectionRef} className="hero">
      <div className="hero__noise" />

      <div className="hero__container">
        <div className="hero__content">
          <p ref={eyebrowRef} className="hero__eyebrow">
            Autor român
          </p>

          <h1 ref={titleRef} className="hero__title">
            Alexandru{" "}
            <span className="hero__title-texture">Grama</span>
          </h1>

          <p ref={bookTitleRef} className="hero__book-title">
            Cur<img
              src="/images/book-symbol.svg"
              alt="v"
              className="book-symbol"
              width={48}
              height={110}
            />a de pe Biruinței
          </p>

          <p ref={subtitleRef} className="hero__subtitle">
            Un loc în care dorința se lovește de principii.
          </p>

          <div ref={ctaRef} className="hero__actions">
            <a
              href="#order"
              className="hero__button hero__button--primary"
            >
              Comandă cartea
            </a>

            <a
              href="#cartea"
              className="hero__button hero__button--ghost"
            >
              Descoperă cartea
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div ref={bookWrapRef} className="hero__visual">
          <div ref={glowRef} className="hero__glow" />

            <button
              type="button"
              className={`book ${isOpen ? 'is-open' : ''}`}
              ref={bookRef}
              onClick={toggleBook}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Închide fragmentul' : 'Deschide fragmentul'}
            >
            <div className="book__body">
              <div className="book__pages" />

              <div ref={revealPageRef} className="book__page-reveal">
                <div ref={revealTextRef} className="book__page-content">
                  <p className="book__page-label">Fragment</p>
                  <p className="book__page-text">
                    „Unele străzi nu duc nicăieri. Doar te întorc, mai murdar,
                    în același loc din tine.”
                  </p>
                </div>
              </div>

              <div ref={coverRef} className="book__cover">
                <img
                  src="/images/curva_cover.webp"
                  alt="Curva de pe Biruinței - Alexandru Grama"
                  className="book__cover-img"
                  width={569}
                  height={785}
                  fetchPriority="high"
                />
              </div>
            </div>

            <div className="book__shadow" />
          </button>
        </div>
      </div>
    </section>
  )
}