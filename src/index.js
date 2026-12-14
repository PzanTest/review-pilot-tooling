/**
 * Returns the banner text for the given name.
 *
 * @param {string} name
 * @param {object} [options]
 * @param {string} [options.greeting='Hello'] The word before the name.
 * @returns {string}
 */
export function formatBanner( name, { greeting = 'Hello' } = {} ) {
	return `${ greeting }, ${ name }!`;
}
