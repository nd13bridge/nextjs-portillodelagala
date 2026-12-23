import type { Metadata } from 'next';
import Link from 'next/link';
import ContentBlocks from '@/app/components/content-blocks';
import SiteFooter from '@/app/components/site-footer';
import { notFound } from 'next/navigation';
import { services } from '@/lib/services';
import { jsonLd, serviceSchema } from '@/lib/schema';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return { title: service.seoTitle, description: service.description };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);

  return (
    <>
      <a className="skip-link" href="#servicio">Saltar al servicio</a>
      <main id="servicio">
        <div className="profile-hero">
          <div className="service-intro">
            <h1>{service.title}</h1>
            <p>{service.introduction}</p>
            <Link className="contact-cta" href="/contacto">Contacto</Link>
          </div>
        </div>
        <div className="profile-body">
          {service.sections.map(([heading, ...blocks]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <ContentBlocks blocks={blocks} />
            </section>
          ))}
          <section className="service-faq">
            <h2>Preguntas frecuentes</h2>
            <div className="faq-list">
              {service.faqs.map(([question, answer], index) => (
                <details className="faq-item" key={question} open={index === 0}>
                  <summary><h3>{question}</h3></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
            <Link className="contact-cta contact-cta-on-dark" href="/contacto">Contacto</Link>
          </section>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema(service))} />
      <SiteFooter />
    </>
  );
}
