import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { name, email, phone, address } = req.body;

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ error: 'Numele este prea scurt.' });
  }

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Email invalid.' });
  }

  if (!phone || phone.trim().length < 6) {
    return res.status(400).json({ error: 'Telefon invalid.' });
  }

  if (!address || address.trim().length < 8) {
    return res.status(400).json({ error: 'Adresa este prea scurtă.' });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanPhone = phone.trim();
  const cleanAddress = address.trim();

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safePhone = escapeHtml(cleanPhone);
  const safeAddress = escapeHtml(cleanAddress).replace(/\n/g, '<br />');

  try {
    const { error } = await resend.emails.send({
      from: "Comanda Carte <contact@emiliagrama.com>",
      to: process.env.ORDER_EMAIL,
      reply_to: cleanEmail,
      subject: `Comandă nouă carte – ${cleanName}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>Comandă nouă</h2>
          <p><strong>Nume:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Telefon:</strong> ${safePhone}</p>
          <p><strong>Adresă livrare:</strong><br />${safeAddress}</p>
          <p><strong>Plată:</strong> Ramburs</p>
        </div>
      `,
      text: `
        Comandă nouă

        Nume: ${cleanName}
        Email: ${cleanEmail}
        Telefon: ${cleanPhone}
        Adresă livrare: ${cleanAddress}

        Plată: Ramburs
      `,
    });

    if (error) {
      return res.status(500).json({ error: 'Eroare la trimiterea emailului.' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'A apărut o eroare. Încearcă din nou.' });
  }
}