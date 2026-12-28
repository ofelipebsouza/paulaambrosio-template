export const HOUZZ_PROFILE_URL = 'https://www.houzz.com/pro/paula-ambrosio61/paula-ambrosio-interiors-design';

/**
 * Central site configuration — single source of truth for the brand entity,
 * contact data, canonical URLs and navigation. Used by the SEO system,
 * structured-data utilities, layouts and components.
 */

export const SITE = {
	url: 'https://www.paulaambrosio.com',
	name: 'Paula Ambrosio Interior Design',
	shortName: 'Paula Ambrosio',
	description:
		'Luxury interior design studio in Miami. Turnkey, residential and hospitality interiors across South Florida, from concept to keys in hand.',
	email: 'info@paulaambrosio.com',
	phone: '+1 (786) 658-9478',
	phone2: '+1 (786) 208-5412',
	phoneE164: '+17866589478',
	address: '1938 NE 149th St, North Miami, FL 33181',
	locale: 'en_US',
} as const;

/** Use the main studio line for WhatsApp and SMS on every site page. */
export const MESSAGING = {
	whatsapp: `https://wa.me/${SITE.phoneE164.slice(1)}`,
	sms: `sms:${SITE.phoneE164}`,
} as const;

export const PERSON = {
	name: 'Paula Ambrosio',
	jobTitle: 'Principal Designer & Cofounder',
	url: `${SITE.url}/about`,
	sameAs: [
		'https://www.instagram.com/paulaambrosio_',
		'https://www.linkedin.com/in/paula-ambrosio-99b908246',
		HOUZZ_PROFILE_URL,
	],
} as const;

/**
 * Canonical flat URLs per the SEO plan (§14): legacy Framer paths stay canonical.
 * Every served route ends with a slash (vercel.json `trailingSlash: true`), so the
 * helpers emit that form and internal links never trigger a 308 redirect.
 */
export const serviceUrl = (id: string): string => `/${id}/`;
export const locationUrl = (id: string): string =>
	id === 'miami'
		? '/interior-design-miami/'
		: id === 'sunny-isles-beach'
			? '/interior-designer-sunny-isles/'
			: id === 'coral-gables'
				? '/locations/coral-gables-interior-design/'
				: `/interior-designer-${id}/`;
export const projectUrl = (id: string): string => `/projects/${id}/`;
export const spaceUrl = (id: string): string => `/spaces/${id}/`;

export const FOOTER_LOCATIONS = [
	{ label: 'Miami', href: locationUrl('miami') },
	{ label: 'North Miami', href: locationUrl('north-miami') },
	{ label: 'Bay Harbor Islands', href: locationUrl('bay-harbor-islands') },
	{ label: 'Key Biscayne', href: locationUrl('key-biscayne') },
	{ label: 'Miami Beach', href: locationUrl('miami-beach') },
	{ label: 'Sunny Isles Beach', href: locationUrl('sunny-isles-beach') },
	{ label: 'Aventura', href: locationUrl('aventura') },
	{ label: 'Bal Harbour', href: locationUrl('bal-harbour') },
	{ label: 'Hillsboro Beach', href: locationUrl('hillsboro-beach') },
	{ label: 'Boca Raton', href: locationUrl('boca-raton') },
	{ label: 'Palm Beach', href: locationUrl('palm-beach') },
	{ label: 'Delray Beach', href: locationUrl('delray-beach') },
	{ label: 'Coral Gables', href: locationUrl('coral-gables') },
	{ label: 'Fort Lauderdale', href: locationUrl('fort-lauderdale') },
	{ label: 'Surfside', href: locationUrl('surfside') },
	{ label: 'Pinecrest', href: locationUrl('pinecrest') },
] as const;

/**
 * Desktop navigation mirrors the reference layout: links either side
 * of the centered wordmark. Items with `children` render a hover dropdown
 * (desktop) and an expandable group (mobile menu).
 */
export const NAV_LEFT = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/about/' },
	{
		label: 'Services',
		href: '/services/',
		children: [
			{ label: 'Millwork', href: '/millwork/' },
			{ label: 'Design Consultation', href: serviceUrl('design-consultation-miami') },
			{ label: 'Design Express', href: serviceUrl('design-express-miami') },
			{ label: 'Turnkey Interior Design', href: serviceUrl('turnkey-interior-design-miami') },
			{ label: 'Penthouse Interior Design', href: '/penthouse-interior-design-miami-beach/' },
			{ label: 'Luxury Residential Design', href: serviceUrl('luxury-residential-interior-design-miami') },
			{ label: 'Condo Renovation Design', href: serviceUrl('condo-renovation-interior-design-miami') },
			{ label: 'Hospitality Interior Design', href: serviceUrl('hospitality-interior-design-miami') },
		],
	},
	{
		label: 'Projects',
		href: '/projects/',
		children: [
			{ label: 'Kitchen', href: spaceUrl('kitchen') },
			{ label: 'Primary Bedroom', href: spaceUrl('primary-bedroom') },
			{ label: 'Bathroom', href: spaceUrl('bathroom') },
			{ label: 'Laundry Room', href: spaceUrl('laundry-room') },
			{ label: 'Closet', href: spaceUrl('closet') },
			{ label: 'Living Room', href: spaceUrl('living-room') },
			{ label: 'Home Theater', href: spaceUrl('home-theater') },
			{ label: 'Game Room', href: spaceUrl('game-room') },
		],
	},
] as const;

export const NAV_RIGHT = [
	{
		label: 'Locations',
		href: '/locations/',
		children: [
			...FOOTER_LOCATIONS.slice(0, 1),
			{ label: 'ONE Park Tower', href: '/one-park-tower-interior-design/' },
			{ label: 'Rivage Bal Harbour', href: '/rivage-bal-harbour-interior-design/' },
			...FOOTER_LOCATIONS.slice(1),
		],
	},
	{ label: 'Journal', href: '/journal/' },
	{ label: 'Press', href: '/press/' },
	{ label: 'Shop', href: '/shop/' },
	{ label: 'Contact', href: '/contact/' },
] as const;

/** Every navigation destination, in menu order — used by the mobile menu. */
export const NAV_LINKS = [...NAV_LEFT.slice(1), ...NAV_RIGHT] as const;

/** Studio social profiles — real destinations only (§42). */
export const SOCIAL_LINKS = [
	{ label: 'Instagram', href: 'https://www.instagram.com/paulaambrosio_' },
	{ label: 'TikTok', href: 'https://www.tiktok.com/@thepaulaambrosio' },
	{ label: 'Threads', href: 'https://www.threads.net/@paulaambrosio_' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/paula-ambrosio-99b908246' },
	{ label: 'Houzz', href: HOUZZ_PROFILE_URL },
] as const;

/**
 * Absolute URL helper — keeps canonicals/OG images correct on any host.
 *
 * Pages are served with a trailing slash (vercel.json sets `trailingSlash: true`
 * and the XML sitemap already emits that form), so page paths are normalised to
 * it: canonical, og:url and structured-data URLs then match the URL the server
 * actually serves instead of pointing at a 308 redirect. Asset paths keep their
 * extension and are returned untouched.
 */
export function absoluteUrl(path: string): string {
	if (path.startsWith('http')) return path;
	const normalized = path.startsWith('/') ? path : `/${path}`;
	if (normalized.endsWith('/') || /\.[a-z0-9]{2,5}$/i.test(normalized)) return `${SITE.url}${normalized}`;
	return `${SITE.url}${normalized}/`;
}
