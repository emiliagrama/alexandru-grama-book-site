import '../styles/Footer.css'
import PrivacyPolicy from './PrivacyPolicy'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <p>
          © {new Date().getFullYear()} Alexandru Grama
        </p>

        <div className="footer__socials">
            <a
                href="https://www.facebook.com/profile.php?id=61582251834863"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Alexandru Grama pe Facebook"
            >
                <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                >
                <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.7.3-1 1-1z" />
                </svg>
            </a>
        </div>

        <div className="footer__contact">
            <a href="mailto:taorap@yahoo.com">
                taorap@yahoo.com
            </a>

            <a href="tel:+40759140784">
                +40759 140 784
            </a>
        </div>

      </div>
        <div className="container footer__legal">
            <PrivacyPolicy />
                    <a
            href="https://emiliagrama.com"
            target="_blank"
            rel="noopener noreferrer"
            >
            Website by Emilia Grama ↗
            </a>
        </div>
    </footer>
  )
}