# Portillo de la Gala Abogados

Web del despacho Portillo de la Gala Abogados (www.portillodelagala.com). Next.js App Router y TypeScript, publicada en Vercel.

## Desarrollo

```sh
npm ci
npm run dev
```

## Comprobación y publicación

```sh
npm run lint
npm run build
npm run typecheck
```

Un push a `main` se publica en producción. Los datos del despacho están en `lib/content.ts`.

El formulario de contacto necesita en Vercel `RESEND_API_KEY` y `CONTACT_FROM_EMAIL`. Son opcionales `CONTACT_TO_EMAIL` (si falta, se usa `firm.email`) y `CONTACT_BCC_EMAIL`.

## Contenido

No se han inventado empleadores, clientes ni méritos individuales.

La fotografía es conceptual, generada con IA; no representa las instalaciones reales del despacho. Está en `public/images/columnas-travertino.webp` y se entrega optimizada mediante next/image.

Imagen creada con la herramienta integrada ImageGen. Prompt del recurso: “Standalone architectural photograph: monumental pale limestone square piers in receding perspective, diagonal afternoon sun and shadows, subtle stone grain, floor in lower quarter, portrait 3:4. No people, furniture, text, logos or tint overlay.”
