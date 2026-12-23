import type { Metadata } from 'next';
import SiteFooter from '@/app/components/site-footer';
import { firm } from '@/lib/content';
import ContactForm from './contact-form';

export const metadata: Metadata = {
  title: `Contacto | ${firm.name}`,
  description: `Contacte con ${firm.name}: teléfono, email, dirección en Benidorm (Alicante) y formulario de consulta. Atendemos asuntos de toda España.`,
};

export default function ContactPage() {
  return (
    <>
      <a className="skip-link" href="#contacto">Saltar al contenido</a>
      <main id="contacto">
        <div className="profile-hero">
          <div className="service-intro contact-intro">
            <h1>Contacto</h1>
            <ContactForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
