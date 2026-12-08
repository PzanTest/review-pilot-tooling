import { describe, expect, it } from 'vitest';
import { formatBanner } from '../src/index.js';

describe( 'formatBanner()', () => {
	it( 'greets the given name', () => {
		expect( formatBanner( 'Ada' ) ).toBe( 'Hello, Ada!' );
	} );

	it( 'uses the given greeting', () => {
		expect( formatBanner( 'Ada', { greeting: 'Welcome' } ) ).toBe( 'Welcome, Ada!' );
	} );
} );
