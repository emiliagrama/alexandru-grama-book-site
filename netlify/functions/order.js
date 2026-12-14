import { Resend } from 'resend';

export const config = {
  path: "/api/order"
};

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default async function handler(req) {
  if (req.method !== 'POST') {
    return Response.json(
      { error: 'Method not allowed.' },
      { status: 405 }
    );
  }

  let body;

  try {
    body = await req.json();
  } catch {
    return Response.json(
      { error: 'Datele introduse sunt invalide.' },
      { status: 400 }
    );
  }

  const { name, email, phone, address } = body || {};

  if (![name, email, phone, address].every(
    value => typeof value === 'string'
  )) {
    return Response.json(
      { error: 'Datele introduse sunt invalide.' },
      { status: 400 }
    );
  }

  if (
    name.length > 100 ||
    email.length > 254 ||
    phone.length > 30 ||
    address.length > 500
  ) {
    return Response.json(
      { error: 'Datele introduse sunt prea lungi.' },
      { status: 400 }
    );
  }

  if (!name || name.trim().length < 2) {
    return Response.json(
      { error: 'Numele este prea scurt.' },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return Response.json(
      { error: 'Email invalid.' },
      { status: 400 }
    );
  }

  if (!phone || phone.trim().length < 6) {
    return Response.json(
      { error: 'Telefon invalid.' },
      { status: 400 }
    );
  }

  if (!address || address.trim().length < 8) {
    return Response.json(
      { error: 'Adresa este prea scurtă.' },
      { status: 400 }
    );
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
    if (!process.env.RESEND_API_KEY || !process.env.ORDER_EMAIL) {
      return Response.json(
        { error: 'Serviciul de comenzi este momentan indisponibil.' },
        { status: 503 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: "Alexandru Grama <contact@alexandrugrama.com>",
      to: process.env.ORDER_EMAIL,
      replyTo: cleanEmail,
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
      return Response.json(
        { error: 'Eroare la trimiterea emailului.' },
        { status: 500 }
      );
    }

    return Response.json(
      { success: true },
      { status: 200 }
    );

  } catch (err) {
    return Response.json(
      { error: 'A apărut o eroare. Încearcă din nou.' },
      { status: 500 }
    );
  }
}