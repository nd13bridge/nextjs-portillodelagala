'use client';

import { useState } from 'react';

export type PhoneCountry = { code: string; name: string; prefix: string };

export const defaultCountry = 'ES';

// Letras de bandera Unicode: ES → 🇪🇸.
const flagEmoji = (code: string) => String.fromCodePoint(...[...code].map((letter) => 0x1f1a5 + letter.charCodeAt(0)));

type Props = { countries: PhoneCountry[]; country?: string; phone?: string };

export default function PhoneField({ countries, country = defaultCountry, phone }: Props) {
  const [selected, setSelected] = useState(country);
  const prefix = countries.find(({ code }) => code === selected)?.prefix;

  return (
    <div className="contact-field">
      <label htmlFor="contact-phone">Teléfono <span>(opcional)</span></label>
      <div className="contact-phone">
        {/* El <select> nativo queda transparente sobre la bandera y el prefijo. */}
        <div className="contact-prefix">
          <span className="contact-prefix-value" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG diminuto; next/image no aporta nada */}
            <img src={`/banderas/${selected}`} alt="" width={24} height={16} />
            +{prefix}
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="m1.5 3.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.3" /></svg>
          </span>
          <select name="country" aria-label="Prefijo de país" autoComplete="off" defaultValue={country} onChange={(event) => setSelected(event.target.value)}>
            {countries.map(({ code, name, prefix }) => (
              <option key={code} value={code}>{flagEmoji(code)} {name} (+{prefix})</option>
            ))}
          </select>
        </div>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} defaultValue={phone} />
      </div>
    </div>
  );
}
