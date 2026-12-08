# review-pilot-tooling

A public test package for a pilot of automated pull request reviews. A private test repository uses this package as its tooling.

## Scripts

- `pnpm test`: runs the unit tests.

## API

- `formatBanner( name, { greeting } )`: returns `<greeting>, <name>!`. The default greeting is "Hello".
- The default export is not available. Import `formatBanner` by name.
