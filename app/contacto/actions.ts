'use server';

import { checkBotId } from 'botid/server';
import { isSupportedCountry, parsePhoneNumberFromString } from 'libphonenumber-js';
import { firm } from '@/lib/content';

export type ContactState = { status: 'idle' | 'sent' | 'error'; message: string; attempt?: number; fields?: Record<string, string> };

const limits = { name: 120, email: 200, phone: 40, country: 2, message: 5000 };

const confirmationSubject = `Hemos recibido su consulta | ${firm.name}`;

function confirmationText() {
  const { streetAddress, postalCode, locality, region } = firm.address;
  return [
    'Hola:',
    '',
    `Gracias por escribir a ${firm.name}. Hemos recibido su consulta a través de nuestra web y le responderemos lo antes posible.`,
    '',
    'Un saludo,',
    '',
    firm.name,
    streetAddress,
    `${postalCode} ${locality} (${region})`,
    `(+34) ${firm.phone}`,
    firm.url.replace('https://', ''),
    '',
    '—',
    `Ha recibido este correo porque se ha enviado el formulario de contacto de ${firm.url.replace('https://', '')} con esta dirección. Si no ha sido usted, puede ignorarlo.`,
  ].join('\n');
}

export async function sendContact(previous: ContactState, formData: FormData): Promise<ContactState> {
  const read = (key: keyof typeof limits) => String(formData.get(key) ?? '').trim().slice(0, limits[key]);
  const fields = { name: read('name'), email: read('email'), phone: read('phone'), country: read('country'), message: read('message') };
  const fail = (message: string): ContactState => ({ status: 'error', message, attempt: (previous.attempt ?? 0) + 1, fields });

  // A los bots se les responde como si el envío hubiera ido bien, pero no se manda nada.
  const ignored: ContactState = { status: 'sent', message: 'Gracias. Hemos recibido su mensaje.' };

  // Campo trampa: los humanos no lo ven; si viene relleno, es un bot.
  if (String(formData.get('website') ?? '') !== '') return ignored;

  // Un nombre con enlaces no lo escribe una persona.
  if (/https?:\/\/|www\./i.test(fields.name)) return ignored;

  // Vercel BotID: comprobación invisible del navegador. Si el servicio falla, seguimos con el resto de filtros.
  try {
    if ((await checkBotId()).isBot) return ignored;
  } catch {}

  if (!fields.name || !fields.email || !fields.message) {
    return fail('Indique su nombre, su email y el mensaje.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return fail('Revise el email: no parece válido.');
  }
  // El teléfono es opcional. Si el número ya lleva su propio prefijo (+44…), manda ese y no el del desplegable.
  const phone = parsePhoneNumberFromString(fields.phone, isSupportedCountry(fields.country) ? fields.country : 'ES');
  if (fields.phone && !phone?.isValid()) {
    return fail('Revise el teléfono: no parece válido para el país elegido.');
  }
  if (formData.get('privacy') !== 'on') {
    return fail('Para enviar el mensaje debe aceptar la información sobre protección de datos.');
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const fallback = `Ahora mismo no podemos enviar el formulario. Llámenos al (+34) ${firm.phone} o escríbanos a ${firm.email}.`;
  if (!apiKey || !from) return fail(fallback);

  const text = [
    `Nombre: ${fields.name}`,
    `Email: ${fields.email}`,
    `Teléfono: ${phone?.formatInternational() ?? '—'}`,
    '',
    fields.message,
  ].join('\n');

  const send = (email: Record<string, unknown>) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, ...email }),
    });

  try {
    const response = await send({
      to: [process.env.CONTACT_TO_EMAIL || firm.email],
      // Copia oculta opcional (CONTACT_BCC_EMAIL en Vercel), para no dejar direcciones personales en el código.
      ...(process.env.CONTACT_BCC_EMAIL ? { bcc: [process.env.CONTACT_BCC_EMAIL] } : {}),
      reply_to: fields.email,
      subject: `Consulta web: ${fields.name}`.slice(0, 150),
      text,
    });
    if (!response.ok) return fail(fallback);
  } catch {
    return fail(fallback);
  }

  // Acuse de recibo a quien escribe. Solo llega aquí lo que ha pasado los filtros antispam, y no repite
  // nada de lo que escribió el usuario, para que nadie pueda usar el formulario para mandar textos a terceros.
  // Si falla, la consulta ya se ha recibido, así que no se muestra error.
  try {
    await send({ to: [fields.email], subject: confirmationSubject, text: confirmationText() });
  } catch {}

  return { status: 'sent', message: 'Gracias. Hemos recibido su mensaje y le responderemos lo antes posible.' };
}
