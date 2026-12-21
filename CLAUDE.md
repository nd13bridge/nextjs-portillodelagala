@AGENTS.md

# Tareas pendientes para el lanzamiento

Lista definitiva a 21 de diciembre de 2026. Marca cada tarea con `[x]` al terminarla.

## Datos que tiene que facilitar el despacho

- [ ] **Titular del despacho.** Falta en el aviso legal (`app/aviso-legal/page.tsx`) y en la política de privacidad (`app/politica-de-privacidad/page.tsx`). El NIF/DNI no se publica, por decisión de Fernando (21-dic-2026). Al poner el titular, quitar el aviso de "Borrador" de las páginas legales, incluida la política de cookies.
- [ ] **Fotos definitivas de los dos abogados.** Fernando Portillo Laguna y Emma Tania de la Gala Gallego. Las imágenes se configuran en `lib/portraits.ts` (ahora mismo la de Tania no tiene foto propia).
- [ ] **Horario real.** La web y el schema dicen L-V 9-14 y 16-19 (`firm.openingHours` en `lib/content.ts`); el perfil de Google Business cierra a las 20:00. Tienen que coincidir.
- [ ] **Buzón info@portillodelagala.com.** Terminar la verificación de Google Workspace para que reciba correo (los registros DNS ya están en Vercel).

## Lanzamiento

- [ ] **Abrir la web a buscadores.** Es el último paso. Quitar el `Disallow: /` de `app/robots.txt`, el `robots: { index: false, follow: false }` de `app/layout.tsx` y la cabecera `X-Robots-Tag: noindex, nofollow` de `next.config.ts`. Añadir a `app/robots.txt` la línea `Sitemap: https://www.portillodelagala.com/sitemap.xml`.
- [x] **Sitemap.** Creado en `app/sitemap.ts` con todas las páginas; las de `lib/services.ts` se añaden solas, el resto hay que añadirlas a mano.
- [ ] **Google Search Console.** La verificación anterior era del dominio antiguo. Dar de alta portillodelagala.com y enviar el sitemap.

## Después del lanzamiento

- [ ] **Google Business Profile.** Verificar el perfil (lo hará Fernando, por vídeo en el despacho) y renombrarlo a Portillo de la Gala Abogados; añadir la web y "Entresuelo 2-2" en la dirección.
- [ ] **Enlaces en el schema.** En `lib/schema.ts`, añadir al `LegalService` del despacho la propiedad `sameAs` con los enlaces al perfil de Google Business Profile y a LinkedIn. El nombre, la dirección y el teléfono del schema deben coincidir exactamente con los de Google Business Profile.
