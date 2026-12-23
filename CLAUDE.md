@AGENTS.md

# Tareas pendientes para el lanzamiento

Lista definitiva a 21 de diciembre de 2026. Borra cada tarea al terminarla; el historial de git la conserva.

## Datos que tiene que facilitar el despacho

- [ ] **Fotos definitivas de los dos abogados.** Fernando Portillo Laguna y Emma Tania de la Gala Gallego. Las imágenes se configuran en `lib/portraits.ts` (ahora mismo la de Tania no tiene foto propia).
- [ ] **Confirmar el horario.** Provisional hasta que lo confirme el despacho. La web y el schema dicen L-V 9-14 y 16-19 (`firm.openingHours` en `lib/content.ts`); el perfil de Google Business cierra a las 20:00. Tienen que coincidir.

## Lanzamiento

- [ ] **Abrir la web a buscadores.** Es el último paso antes de Google Search Console. Hazlo solo cuando Nacho lo pida expresamente, porque al publicarlo Google puede indexar la web. Quitar el `Disallow: /` de `app/robots.txt`, el `robots: { index: false, follow: false }` de `app/layout.tsx` y la cabecera `X-Robots-Tag: noindex, nofollow` de `next.config.ts`. Añadir a `app/robots.txt` la línea `Sitemap: https://www.portillodelagala.com/sitemap.xml`.
- [ ] **Google Search Console.** La verificación anterior era del dominio antiguo. Después de abrir la web a buscadores, dar de alta portillodelagala.com y enviar el sitemap.

## Después del lanzamiento

- [ ] **Google Business Profile.** Verificar el perfil (lo hará Fernando, por vídeo en el despacho) y renombrarlo a Portillo de la Gala Abogados; añadir la web y "Entresuelo 2-2" en la dirección, y poner el teléfono de la web, 666 271 818.
- [ ] **Enlaces en el schema.** En `lib/schema.ts`, añadir al `LegalService` del despacho la propiedad `sameAs` con los enlaces al perfil de Google Business Profile y a LinkedIn. El nombre, la dirección y el teléfono del schema deben coincidir exactamente con los de Google Business Profile.
