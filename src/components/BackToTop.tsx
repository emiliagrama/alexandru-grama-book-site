import { useEffect, useState } from 'react'
import '../styles/BackToTop.css'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Înapoi sus"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      ↑
    </button>
  )
}