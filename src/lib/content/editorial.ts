/** Property name reserved for internal notes anywhere in the content tree. */
const EDITORIAL_KEY = "editorialNote";

/**
 * Validated content (Zod output) only contains plain objects, arrays and
 * primitives. Anything else (class instances, Dates, Maps…) is left untouched
 * rather than being rebuilt as a plain object.
 */
function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function strip(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(strip);
  if (!isPlainObject(value)) return value;
  const copy: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(value)) {
    if (key === EDITORIAL_KEY) continue;
    // defineProperty keeps a literal "__proto__" key as data instead of
    // changing the copy's prototype.
    Object.defineProperty(copy, key, { value: strip(child), enumerable: true, writable: true, configurable: true });
  }
  return copy;
}

/**
 * Returns a deep copy without any `editorialNote` property, at any depth
 * (sources, translations and any nested structure that may gain one in the
 * future). The input is never mutated. The content loaders apply it whenever
 * preview mode is off, so public pages never receive those notes: they are
 * absent from the data, not merely hidden in the UI.
 */
export function withoutEditorialNotes<T>(entry: T): T {
  return strip(entry) as T;
}
