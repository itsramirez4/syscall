/**
 * Small-number modular arithmetic for the key exchange block. The block only
 * allows primes below 1000, so every intermediate product fits in a double.
 */

/** base^exponent mod modulus, by repeated squaring. */
export function modPow(base: number, exponent: number, modulus: number): number {
  let result = 1;
  let factor = base % modulus;
  for (let rest = exponent; rest > 0; rest = Math.floor(rest / 2)) {
    if (rest % 2 === 1) result = (result * factor) % modulus;
    factor = (factor * factor) % modulus;
  }
  return result;
}

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let divisor = 2; divisor * divisor <= n; divisor++) {
    if (n % divisor === 0) return false;
  }
  return true;
}

/**
 * Whether g generates every non-zero value mod the prime p, so that each
 * secret exponent from 1 to p − 2 gives a different public value.
 */
export function isPrimitiveRoot(g: number, p: number): boolean {
  if (!isPrime(p) || g < 2 || g >= p) return false;
  const seen = new Set<number>();
  for (let exponent = 1; exponent < p; exponent++) seen.add(modPow(g, exponent, p));
  return seen.size === p - 1;
}
