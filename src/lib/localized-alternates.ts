import { SITE } from '../config';

const clusters = [
  ['/', '/pt/', '/es/'],
  ['/turnkey-interior-design-miami/', '/pt/design-de-interiores-turnkey-miami/', '/es/diseno-de-interiores-llave-en-mano-miami/'],
  ['/design-express-miami/', '/pt/mobiliar-apartamento-miami/', '/es/amueblar-apartamento-miami/'],
  ['/millwork/', '/pt/marcenaria-sob-medida-miami/', '/es/carpinteria-a-medida-miami/'],
] as const;

export function localizedAlternates(canonical: string) {
  const cluster = clusters.find((group) => group.some((path) => `${SITE.url}${path}` === canonical));
  if (!cluster) return [];
  return [
    { lang: 'en-US', url: `${SITE.url}${cluster[0]}` },
    { lang: 'pt-BR', url: `${SITE.url}${cluster[1]}` },
    { lang: 'es-US', url: `${SITE.url}${cluster[2]}` },
    { lang: 'x-default', url: `${SITE.url}${cluster[0]}` },
  ];
}
