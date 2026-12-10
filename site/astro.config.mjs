// Enable Navigation Icons' site: a landing page (src/pages/index.astro) and
// Starlight docs. Published to GitHub Pages at
// https://bmx269.github.io/enable-navigation-icons/ by .github/workflows/site.yml.
// Screenshots, the banner and the icon are copied in from the plugin repo by
// scripts/copy-assets.mjs, so they are never duplicated in git.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig( {
	site: 'https://bmx269.github.io',
	base: '/enable-navigation-icons',
	trailingSlash: 'always',
	integrations: [
		starlight( {
			title: 'Enable Navigation Icons',
			description:
				'Add icons to the items in the WordPress Navigation block, from 297 built-in icons, the WordPress Icon API or your own SVG.',
			logo: { src: './src/assets/icon.png' },
			favicon: '/favicon.png',
			components: {
				// Same navy bar and links as the landing page.
				Header: './src/components/DocsHeader.astro',
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/bmx269/enable-navigation-icons',
				},
				{
					icon: 'external',
					label: 'WordPress.org',
					href: 'https://wordpress.org/plugins/enable-navigation-icons/',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/bmx269/enable-navigation-icons/edit/main/site/',
			},
			customCss: [
				'@fontsource-variable/open-sans',
				'@fontsource-variable/raleway',
				'./src/styles/docs.css',
			],
			sidebar: [
				{ label: 'Overview', link: '/docs/' },
				{ label: 'Getting started', items: [ { autogenerate: { directory: 'docs/getting-started' } } ] },
				{ label: 'Settings', items: [ { autogenerate: { directory: 'docs/settings' } } ] },
				{ label: 'Icons', items: [ { autogenerate: { directory: 'docs/icons' } } ] },
				{ label: 'Developers', collapsed: true, items: [ { autogenerate: { directory: 'docs/developers' } } ] },
				{ label: 'FAQ', link: '/docs/faq/' },
				{ label: 'Support and contributing', link: '/docs/support/' },
			],
		} ),
	],
} );
