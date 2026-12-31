import raw from '../service-area.json';

export type ServiceAreaBandKey =
	| '0_10_miles'
	| '10_20_miles'
	| '20_30_miles'
	| '30_40_miles'
	| '40_50_miles'
	| '50_plus_miles';

export interface ServiceAreaEntry {
	name: string;
	type: string;
	distance_miles: number;
	/** Optional map URL for the area subsite footer iframe (embed or share link). Omit or use "" for default shop map. */
	map?: string;
}

export interface ServiceAreaRecord extends ServiceAreaEntry {
	slug: string;
	bandKey: ServiceAreaBandKey;
}

/** Which distance bands to generate pages for. Expand when ready. */
export const BUILD_BANDS: readonly ServiceAreaBandKey[] = ['0_10_miles'];

const serviceAreaData = raw as Record<ServiceAreaBandKey, ServiceAreaEntry[]>;

export function slugFromName(name: string): string {
	return name
		.trim()
		.toLowerCase()
		.replace(/['']/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

/** Natural phrase for copy (no mileage). */
export function placeReferral(entry: ServiceAreaEntry): string {
	switch (entry.type) {
		case 'city':
			return `the city of ${entry.name}`;
		case 'village':
			return `the village of ${entry.name}`;
		case 'town':
			return `the town of ${entry.name}`;
		case 'unincorporated community':
			return `the ${entry.name} area`;
		default:
			return entry.name;
	}
}

export function getAreasForBuild(): ServiceAreaRecord[] {
	const flat = BUILD_BANDS.flatMap((bandKey) =>
		(serviceAreaData[bandKey] ?? []).map((entry) => ({ entry, bandKey }))
	);
	const slugCounts = new Map<string, number>();
	for (const { entry } of flat) {
		const s = slugFromName(entry.name);
		slugCounts.set(s, (slugCounts.get(s) ?? 0) + 1);
	}
	return flat.map(({ entry, bandKey }) => {
		const base = slugFromName(entry.name);
		const slug =
			(slugCounts.get(base) ?? 0) > 1
				? `${base}-${bandKey.replace(/_/g, '-')}`
				: base;
		return { ...entry, bandKey, slug };
	});
}

/** Static paths for `src/pages/service-area/[slug]/*.astro` subsite pages. */
export function getServiceAreaStaticPaths() {
	return getAreasForBuild().map((area) => ({
		params: { slug: area.slug },
		props: { area },
	}));
}

/** Section titles for `/service-areas/` index (no mileage). */
export const BAND_INDEX_SECTION_TITLE: Record<ServiceAreaBandKey, string> = {
	'0_10_miles': 'Lake Country & nearby',
	'10_20_miles': 'Extended surrounding area',
	'20_30_miles': 'Regional service area',
	'30_40_miles': 'Broader Wisconsin region',
	'40_50_miles': 'Farther Wisconsin reach',
	'50_plus_miles': 'Greater Wisconsin',
};
