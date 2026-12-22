export const site = {
  name: 'HOIAN WOK & SUSHI',
  shortName: 'HOIAN',
  tagline: 'Sushi, Wok und vietnamesische Küche mitten in Löbau',
  url: 'https://hoian-woksushi.de',
};

export const contact = {
  street: 'Bahnhofstraße 9',
  postalCode: '02708',
  city: 'Löbau',
  owner: 'Viet Toan Do',
  // Für tel:-Links: ohne Leerzeichen, mit Ländervorwahl statt führender Null.
  mobile: '01523 5838933',
  mobileHref: 'tel:+4915235838933',
  email: 'info@hoian-woksushi.de',
  mapsUrl: '', // TODO: Google-Maps-Link einfügen, sonst wird der Button ausgeblendet.
};

// `schema` ist die maschinenlesbare Form für schema.org (`Mo-Sa 10:00-20:00`,
// ASCII-Bindestriche, zweistellige Tageskürzel). Ruhetage lassen sie weg.
export type Hours = { days: string; open: string; schema?: string; note?: string };

export const hours: Hours[] = [
  { days: 'Montag – Samstag', open: '10:00 – 20:00', schema: 'Mo-Sa 10:00-20:00' },
  { days: 'Sonntag', open: 'geschlossen' },
  { days: 'Do, 24.12.2026', open: 'geschlossen' },
  { days: 'Fr, 25.12.2026', open: '10:00 – 20:30' },
  { days: 'Sa, 26.12.2026', open: '10:00 – 20:30' },
  { days: 'So, 27.12.2026', open: '10:00 – 20:30' },
  { days: 'Do, 31.12.2026', open: '10:00 – 20:00' },
  { days: 'Fr, 01.01.2027', open: '10:00 – 20:00' },
  { days: 'Sa, 02.01.2027', open: '10:00 – 20:00' },
];

// Wird auf der Speisekarte und im Footer als Hinweis angezeigt,
// solange die echten Inhalte fehlen. Auf `false` setzen, wenn alles steht.
export const isDraft = false;
