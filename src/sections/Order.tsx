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
            <label>Nume complet</label>
            <input type="text" required />
          </div>

          <div className="order__field">
            <label>Email</label>
            <input type="email" required />
          </div>

          <div className="order__field">
            <label>Telefon</label>
            <input type="tel" required />
          </div>

          <div className="order__field">
            <label>Adresă livrare</label>
            <textarea rows={3} required />
          </div>

          <button type="submit" className="order__submit">
            Trimite comanda
          </button>

        </form>

      </div>
    </section>
  )
}