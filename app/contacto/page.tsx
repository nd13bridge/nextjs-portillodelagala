import type { Metadata } from 'next';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js';
import SiteFooter from '@/app/components/site-footer';
import { firm } from '@/lib/content';
import ContactForm from './contact-form';

export const metadata: Metadata = {
  title: `Contacto | ${firm.name}`,
  description: `Contacte con ${firm.name}: teléfono, email, dirección en Benidorm (Alicante) y formulario de consulta. Atendemos asuntos de toda España.`,
};

const countryNames = new Intl.DisplayNames('es', { type: 'region' });

const countries = getCountries()
  .map((code) => ({ code, name: countryNames.of(code) ?? code, prefix: getCountryCallingCode(code) }))
  .sort((a, b) => a.name.localeCompare(b.name, 'es'));

export default function ContactPage() {
  return (
    <>
      <a className="skip-link" href="#contacto">Saltar al contenido</a>
      <main id="contacto">
        <div className="profile-hero">
          <div className="service-intro contact-intro">
            <h1>Contacto</h1>
            <ContactForm countries={countries} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
