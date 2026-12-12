import '../styles/Order.css'

export default function Order() {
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

        <form className="order__form">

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

          <button type="submit" className="order__submit">
            Trimite comanda
          </button>

        </form>

      </div>
    </section>
  )
}