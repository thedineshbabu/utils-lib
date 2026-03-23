/**
 * @template T
 * @param {T[]} array
 * @param {number} size
 * @returns {T[][]}
 */
export function chunk(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * @template T
 * @param {T[]} array
 * @returns {T[]}
 */
export function unique(array) {
  return [...new Set(array)];
}

/**
 * @param {Record<string, unknown>[]} array
 * @param {string} key
 * @returns {Record<string, Record<string, unknown>[]>}
 */
export function groupBy(array, key) {
  return array.reduce((acc, item) => {
    const groupKey = String(item[key]);
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(item);
    return acc;
  }, {});
}

/**
 * @param {unknown[]} array
 * @returns {unknown[]}
 */
export function flatten() {
  throw new Error("Not implemented");
}
