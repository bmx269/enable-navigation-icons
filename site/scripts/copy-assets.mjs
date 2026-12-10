/**
 * Copies images the site shares with the plugin repo into the site, so there
 * is one source of truth: the WordPress.org screenshots, banner and icon. The
 * copies are git-ignored.
 */
import { cpSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join( dirname( fileURLToPath( import.meta.url ) ), '..' );
const repo = join( site, '..' );

const copy = ( from, to ) => {
	mkdirSync( dirname( to ), { recursive: true } );
	cpSync( from, to );
};

const shots = join( repo, '.wordpress-org' );
for ( const file of readdirSync( shots ) ) {
	if ( /^screenshot-\d+\.png$/.test( file ) ) {
		copy( join( shots, file ), join( site, 'src/assets/screenshots', file ) );
	}
}
copy(
	join( repo, '.wordpress-org/icon-256x256.png' ),
	join( site, 'src/assets/icon.png' )
);
copy(
	join( repo, '.wordpress-org/icon-128x128.png' ),
	join( site, 'public/favicon.png' )
);
copy(
	join( repo, '.wordpress-org/banner-1544x500.png' ),
	join( site, 'public/social.png' )
);
