import type { Metadata } from 'next';
import ContentBlocks from '@/app/components/content-blocks';
import SiteFooter from '@/app/components/site-footer';
import { firm } from '@/lib/content';

export const metadata: Metadata = {
  title: `El despacho | ${firm.name}`,
  description: 'Despacho especializado en derecho registral e inmobiliario con sede en Benidorm (Alicante). Asuntos ante Registros, Catastro y juzgados de toda España.',
};

export default function FirmPage() {
  return (
    <>
      <a className="skip-link" href="#despacho">Saltar al contenido</a>
      <main id="despacho">
        <div className="profile-hero">
          <div className="service-intro">
            <h1>El despacho</h1>
            <p>{firm.introduction}</p>
          </div>
        </div>
        <div className="profile-body">
          <section>
            {firm.presentation.map((blocks, index) => (
              <div className="block-group" key={index}><ContentBlocks blocks={blocks} /></div>
            ))}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
