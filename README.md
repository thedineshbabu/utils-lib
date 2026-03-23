# utils-lib

A small sample utility library for testing **agent-board** applications. It ships plain ESM JavaScript with no build step.

## Scripts

- `npm test` — runs tests with Node’s built-in test runner (`node --test`).

## Known bugs and TODOs

### String utilities (`src/string-utils.js`)

- **`capitalize`**: Does not handle an empty string; indexing `str[0]` throws.
- **`slugify`**: Only replaces spaces with hyphens; special characters are left as-is.
- **`truncate`**: When `maxLength` is less than 3, the `"..."` suffix still consumes three characters and can produce odd or empty-looking results.
- **`toCamelCase`**: Only splits on hyphens; underscore-separated strings are not normalized to camelCase.

### Array utilities (`src/array-utils.js`)

- **`chunk`**: Does not validate `size > 0`; `size === 0` causes an infinite loop.
- **`unique`**: Relies on `Set`; fine for primitives, but duplicate objects (different references) are not deduplicated by value.
- **`groupBy`**: Missing keys on objects become the string `"undefined"` as a group key instead of a defined policy (skip, default bucket, etc.).
- **`flatten`**: Not implemented; calling it throws `"Not implemented"`.

### Tests

- Commented-out tests in `string-utils.test.js` and `array-utils.test.js` document the edge cases above; uncomment them after fixing the implementations.
