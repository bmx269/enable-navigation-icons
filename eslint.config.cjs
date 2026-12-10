/**
 * wp-scripts' default ESLint config, minus two folders:
 * - site/ is the website, its own Astro project with its own dependencies
 *   (not installed at the root), checked by .github/workflows/site.yml.
 * - scratch/ is gitignored working files.
 */
const defaultConfig = require( '@wordpress/scripts/config/eslint.config.cjs' );

module.exports = [ { ignores: [ 'site/**', 'scratch/**' ] }, ...defaultConfig ];
