import { useState } from 'react'
import type { SubmitEvent} from 'react'
import '../styles/Order.css'

export default function Order() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault()

  const form = event.currentTarget
  const formData = new FormData(form)

  setIsSubmitting(true)
  setSuccess(false)
  setError('')

  try {
    const response = await fetch('/api/order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(Object.fromEntries(formData))
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Comanda nu a putut fi trimisă.')
    }

    setSuccess(true)
    form.reset()
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : 'A apărut o eroare. Încearcă din nou.'
    )
  } finally {
    setIsSubmitting(false)
  }
}
  return (
    <section id="order" className="order">
      <div className="order__container">

        <div className="order__intro">
          <h2 className="order__title">Comandă cartea</h2>
          <p className="order__text">
            Completează datele și vei fi contactat pentru confirmarea comenzii.
            Plata se face la livrare (ramburs).
          </p>
        </div>

        <form className="order__form" onSubmit={handleSubmit}>

        <div className="order__field">
          <label htmlFor="name">Nume complet</label>
          <input id="name" name="name" type="text" autoComplete="name" required />
        </div>

        <div className="order__field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>

        <div className="order__field">
          <label htmlFor="phone">Telefon</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required />
        </div>

        <div className="order__field">
          <label htmlFor="address">Adresă livrare</label>
          <textarea id="address" name="address" autoComplete="street-address" rows={3} required />
        </div>

        <button
          type="submit"
          className="order__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Se trimite...' : 'Trimite comanda'}
        </button>
        {success && (
          <p className="order__success" role="status">
            Comanda a fost trimisă cu succes. Vei fi contactat pentru confirmare.
          </p>
        )}

        {error && (
          <p className="order__error" role="alert">
            {error}
          </p>
        )}

        </form>

      </div>
    </section>
  )
}