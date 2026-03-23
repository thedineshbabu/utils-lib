/**
 * @param {string} str
 * @returns {string}
 */
export function capitalize(str) {
  return str[0].toUpperCase() + str.slice(1);
}

/**
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
  return str.trim().toLowerCase().replace(/ /g, "-");
}

/**
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(str, maxLength) {
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength - 3) + "...";
}

/**
 * @param {string} str
 * @returns {string}
 */
export function toCamelCase(str) {
  return str
    .split("-")
    .map((part, i) =>
      i === 0 ? part.toLowerCase() : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
    )
    .join("");
}
