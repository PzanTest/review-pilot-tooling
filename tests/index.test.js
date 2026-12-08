import { describe, expect, it } from 'vitest';
import { formatBanner } from '../src/index.js';

describe( 'formatBanner()', () => {
	it( 'greets the given name', () => {
		expect( formatBanner( 'Ada' ) ).toBe( 'Hello, Ada!' );
	} );
} );
