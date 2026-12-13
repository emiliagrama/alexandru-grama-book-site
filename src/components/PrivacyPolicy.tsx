import { useRef } from 'react'
import '../styles/PrivacyPolicy.css'

export default function PrivacyPolicy() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        className="privacy__trigger"
        onClick={() => dialogRef.current?.showModal()}
      >
        Politica de confidențialitate
      </button>

      <dialog
        ref={dialogRef}
        className="privacy__dialog"
        aria-labelledby="privacy-title"
      >
        <button
          type="button"
          className="privacy__close"
          aria-label="Închide"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>

        <h2 id="privacy-title">
          Politica de confidențialitate
        </h2>

        <p>
          Alexandru Grama este responsabil de prelucrarea
          datelor personale colectate prin acest site.
        </p>

        <h3>Datele colectate</h3>
        <p>
          Prin formularul de comandă sunt colectate numele,
          adresa de e-mail, numărul de telefon și adresa
          de livrare.
        </p>

        <h3>Scopul prelucrării</h3>
        <p>
          Datele sunt utilizate pentru confirmarea,
          procesarea și livrarea comenzilor, precum și
          pentru îndeplinirea obligațiilor legale aplicabile.
        </p>

        <h3>Temeiul legal al prelucrării</h3>
        <p>
          Datele personale sunt prelucrate în vederea încheierii
          și executării contractului de vânzare, conform art. 6
          alin. (1) lit. b) din Regulamentul (UE) 2016/679,
          precum și pentru respectarea obligațiilor legale
          aplicabile, conform lit. c).
        </p>

        <p>
          Furnizarea datelor solicitate prin formularul de
          comandă este necesară pentru procesarea și livrarea
          comenzii. În lipsa acestor date, comanda nu poate
          fi procesată.
        </p>

        <h3>Transmiterea datelor</h3>
        <p>
          Datele necesare procesării comenzilor sunt
          transmise furnizorilor de servicii de găzduire,
          e-mail și curierat.
        </p>

        <h3>Păstrarea datelor</h3>
        <p>
          Datele sunt păstrate atât timp cât este necesar
          pentru gestionarea comenzilor și respectarea
          obligațiilor legale aplicabile.
        </p>

        <h3>Drepturile dumneavoastră</h3>
        <p>
          Pentru orice întrebări privind prelucrarea datelor personale,
          ne puteți contacta la taorap@yahoo.com. Aveți, de asemenea, 
          dreptul de a vă adresa autorității competente în domeniul protecției datelor (ANSPDCP).
        </p>

        <p>
          Pentru solicitări privind datele personale:
          {' '}
          <a href="mailto:taorap@yahoo.com">
            taorap@yahoo.com
          </a>
        </p>
      </dialog>
    </>
  )
}