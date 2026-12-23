import LinkedText from './linked-text';

export type Block =
  | string // Párrafo.
  | { readonly list: readonly string[] } // Lista con viñetas.
  | { readonly terms: readonly string[] } // Lista de elementos cortos, en dos columnas.
  | { readonly steps: readonly string[] } // Pasos numerados.
  | { readonly cards: readonly (readonly [title: string, text: string])[] } // Alternativas en cajas.
  | { readonly listCards: readonly (readonly [title: string, items: readonly string[]])[] } // Cajas con lista.
  | { readonly note: string }; // Texto destacado en una caja.

function Items({ items }: { items: readonly string[] }) {
  return items.map((item) => <li key={item}><LinkedText text={item} /></li>);
}

function ContentBlock({ block }: { block: Block }) {
  if (typeof block === 'string') return <p><LinkedText text={block} /></p>;
  if ('list' in block) return <ul className="block-list"><Items items={block.list} /></ul>;
  if ('terms' in block) return <ul className="block-list block-terms"><Items items={block.terms} /></ul>;
  if ('steps' in block) return <ol className="block-steps"><Items items={block.steps} /></ol>;
  if ('note' in block) return <p className="block-box block-note"><LinkedText text={block.note} /></p>;
  if ('cards' in block) {
    return (
      <div className="block-cards">
        {block.cards.map(([title, text]) => (
          <div className="block-box" key={title}>
            <h3>{title}</h3>
            <p><LinkedText text={text} /></p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="block-cards">
      {block.listCards.map(([title, items]) => (
        <div className="block-box" key={title}>
          <h3>{title}</h3>
          <ul className="block-list"><Items items={items} /></ul>
        </div>
      ))}
    </div>
  );
}

export default function ContentBlocks({ blocks }: { blocks: readonly Block[] }) {
  return blocks.map((block, index) => <ContentBlock key={index} block={block} />);
}
