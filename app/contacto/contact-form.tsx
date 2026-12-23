'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { firm } from '@/lib/content';
import { sendContact, type ContactState } from './actions';
import PhoneField, { type PhoneCountry } from './phone-field';

const initialState: ContactState = { status: 'idle', message: '' };

export default function ContactForm({ countries }: { countries: PhoneCountry[] }) {
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  if (state.status === 'sent') {
    return <p className="contact-form-status" role="status">{state.message}</p>;
  }

  return (
    <form className="contact-form" aria-label="Formulario de contacto" action={formAction}>
      <div className="contact-field">
        <label htmlFor="contact-name">Nombre</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={120} defaultValue={state.fields?.name} />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={state.fields?.email} />
      </div>
      {/* La key vuelve a montar el campo tras cada respuesta: si no, React devuelve el <select> a su valor inicial. */}
      <PhoneField key={state.attempt} countries={countries} country={state.fields?.country} phone={state.fields?.phone} />
      <div className="contact-field">
        <label htmlFor="contact-message">Mensaje</label>
        <textarea id="contact-message" name="message" rows={6} required maxLength={5000} defaultValue={state.fields?.message} />
      </div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">No rellene este campo</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="contact-privacy">
        <p>
          <strong>Protección de datos.</strong> {firm.name} usará sus datos solo para atender su consulta.
          Puede ejercer sus derechos de acceso, rectificación, supresión y demás como se explica en la <Link href="/politica-de-privacidad">política de privacidad</Link>.
        </p>
        <label className="contact-check">
          <input type="checkbox" name="privacy" required />
          <span>He leído y acepto la información sobre protección de datos.</span>
        </label>
      </div>
      {state.status === 'error' && <p className="contact-form-error" role="alert">{state.message}</p>}
      <button className="contact-submit" type="submit" disabled={pending}>
        {pending ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
