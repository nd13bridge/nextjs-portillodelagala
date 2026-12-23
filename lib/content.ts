import type { Block } from '@/app/components/content-blocks';

// Contenido de presentación pendiente de validación por el despacho.
export const firm = {
  name: 'Portillo de la Gala Abogados',
  fullName: 'Portillo de la Gala Abogados',
  // Titular de la web en los textos legales. Su NIF no se publica, por decisión suya.
  owner: 'Fernando Portillo Laguna',
  primaryName: 'Portillo',
  secondaryName: 'de la Gala',
  phone: '666 271 818',
  email: 'info@portillodelagala.com',
  // Dirección pública de la web (dominio principal; portillodelagala.com y los .es redirigen aquí).
  url: 'https://www.portillodelagala.com',
  address: {
    streetAddress: 'C/ La Nucia, 4, entresuelo 2-2',
    postalCode: '03502',
    locality: 'Benidorm',
    region: 'Alicante',
  },
  // Horario propuesto; confirmar con el despacho.
  openingHours: [['09:00', '14:00'], ['16:00', '19:00']],
  preview: true,
  seoTitle: 'Abogado registral e inmobiliario | Portillo de la Gala Abogados',
  description: 'Despacho especializado en derecho registral e inmobiliario: Registro de la Propiedad, Catastro, georreferenciación, compraventas y juicios sobre fincas. Asuntos en toda España.',
  introduction: 'Portillo de la Gala Abogados es un despacho especializado en derecho registral e inmobiliario, con sede en Benidorm (Alicante).',
  // Cada grupo es un apartado sin título de /el-despacho; los bloques, como en lib/services.ts.
  presentation: [
    [
      'Asesoramos a particulares, promotores, constructoras, comunidades de propietarios e inversores, también extranjeros, en todo lo que afecta a una finca, esté donde esté:',
      { list: [
        'Su compra y su venta',
        'Su descripción en el Registro de la Propiedad y en el Catastro',
        'Su superficie y sus linderos',
        'Las obras y divisiones que se hacen sobre ella',
        'Los pleitos que surgen cuando alguien discute su dominio o sus límites',
      ] },
    ],
    [
      'Trabajamos a diario con Registros de la Propiedad, con el Catastro, con notarías y con técnicos topógrafos, y litigamos ante juzgados y audiencias provinciales de toda España.',
      'Esa práctica diaria nos permite anticipar cómo va a calificar un documento el registrador, qué pide el Catastro para corregir una parcela y qué camino es más rápido y seguro en cada caso:',
      { terms: [
        'El notarial',
        'El registral',
        'El catastral',
        'El judicial',
      ] },
    ],
    [
      'Buena parte de este trabajo es documental y se tramita de forma telemática.',
      'Presentamos escritos en Registros y en el Catastro de cualquier provincia, recurrimos ante la Dirección General de Seguridad Jurídica y Fe Pública y nos coordinamos a distancia con la notaría y el técnico de la zona, de modo que podemos llevar su asunto aunque la finca o usted estén lejos de nuestro despacho.',
    ],
    [
      'Nuestra forma de trabajar parte del estudio previo.',
      { listCards: [
        ['Antes de firmar, de presentar o de demandar, revisamos', ['Las notas simples', 'Las certificaciones catastrales', 'Los títulos antiguos', 'La cartografía']],
        ['Le explicamos con claridad', ['Las opciones', 'Sus plazos', 'Sus costes', 'Sus riesgos']],
      ] },
    ],
  ] satisfies Block[][],
  reflection: ['Territorio y patrimonio.', 'Excelencia con nombre propio.'],
};

export const professionals = [
  {
    id: 'fernando',
    name: 'Fernando Portillo Laguna',
    jobTitle: 'Abogado',
    barNumber: '8044',
    barTitle: 'Colegiado',
  },
  {
    id: 'emma',
    name: 'Emma Tania de la Gala Gallego',
    jobTitle: 'Abogada',
    barNumber: '8017',
    barTitle: 'Colegiada',
  },
] as const;
