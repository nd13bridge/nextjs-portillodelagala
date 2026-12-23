import * as flags from 'country-flag-icons/string/3x2';
import { getCountries } from 'libphonenumber-js';

// Banderas del desplegable de prefijos de /contacto, generadas en el build (los emojis de bandera no se ven en Windows).
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getCountries().map((pais) => ({ pais }));
}

export async function GET(_: Request, { params }: { params: Promise<{ pais: string }> }) {
  const { pais } = await params;
  return new Response(flags[pais as keyof typeof flags], {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
}
