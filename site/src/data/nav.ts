/**
 * The site's main navigation, shared by the landing page header and the docs
 * header (src/components/DocsHeader.astro) so the two always match.
 */
const base = import.meta.env.BASE_URL;

export const siteNav = [
	{ label: 'How it works', href: `${ base }#how-it-works` },
	{ label: 'Features', href: `${ base }#features` },
	{ label: 'Docs', href: `${ base }docs/` },
	{ label: 'Support', href: `${ base }docs/support/` },
	{ label: 'WordPress.org', href: 'https://wordpress.org/plugins/enable-navigation-icons/' },
	{ label: 'GitHub', href: 'https://github.com/bmx269/enable-navigation-icons' },
];
