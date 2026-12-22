import Link from 'next/link';

// Convierte los enlaces internos escritos como [texto](/ruta) en enlaces de la web.
export default function LinkedText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    return link ? <Link key={index} href={link[2]}>{link[1]}</Link> : part;
  });
}
