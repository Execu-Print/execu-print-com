export type AreaSubsiteNavItem =
	| { kind: 'area'; segment: string; label: string }
	| { kind: 'site'; href: string; label: string };

/**
 * Planned routes under `/service-area/[slug]/…` (mirrors main site sections).
 * Add `kind: 'area'` entries as pages are implemented.
 */
export const AREA_SUBSITE_NAV_ITEMS: readonly AreaSubsiteNavItem[] = [
	{ kind: 'area', segment: '', label: 'Home' },
	{ kind: 'area', segment: 'printing', label: 'Printing' },
	{ kind: 'area', segment: 'apparel', label: 'Apparel' },
	{ kind: 'area', segment: 'signs-banners', label: 'Signs & Banners' },
	{ kind: 'area', segment: 'vehicle', label: 'Vehicle graphics' },
	{ kind: 'area', segment: 'design', label: 'Design' },
	{ kind: 'area', segment: 'contact-us', label: 'Contact' },
	// { kind: 'site', href: '/service-areas/', label: 'All service areas' },
];

export function areaSubsiteHref(slug: string, segment: string): string {
	const root = `/service-area/${slug}/`;
	if (!segment) return root;
	return `${root}${segment}/`;
}
