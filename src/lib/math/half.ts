/**
 * IEEE 754 half precision (binary16): 1 sign bit, 5 exponent bits, 10 fraction
 * bits. Pure helpers for the floatBits block, shared by its static and
 * interactive states. Exact values use BigInt, so nothing here is itself
 * subject to rounding.
 */

export const WIDTH = 16;
export const EXPONENT_BITS = 5;
export const FRACTION_BITS = 10;
const BIAS = 15;
export const MAX_HALF = 65504;

/** Field of each bit position, most significant first. */
export function fieldOf(index: number): "sign" | "exponent" | "fraction" {
  if (index === 0) return "sign";
  return index <= EXPONENT_BITS ? "exponent" : "fraction";
}

/**
 * Nearest half-precision bit pattern to `value`, rounding ties to even (the
 * IEEE default). `value` is a double, so a decimal literal is rounded twice;
 * for the short decimals used in stories the result is the same as rounding
 * the exact decimal once.
 */
export function toHalfBits(value: number): number {
  if (Number.isNaN(value)) return 0x7e00;
  const sign = value < 0 || Object.is(value, -0) ? 0x8000 : 0;
  const magnitude = Math.abs(value);
  if (magnitude === 0) return sign;

  let exponent = Math.floor(Math.log2(magnitude));
  while (2 ** exponent > magnitude) exponent--;
  while (2 ** (exponent + 1) <= magnitude) exponent++;

  // Below 2^-14 the format is subnormal: the spacing stays at 2^-24.
  const quantum = 2 ** (Math.max(exponent, 1 - BIAS) - FRACTION_BITS);
  const scaled = magnitude / quantum;
  let units = Math.floor(scaled);
  const remainder = scaled - units;
  if (remainder > 0.5 || (remainder === 0.5 && units % 2 === 1)) units++;

  if (exponent < 1 - BIAS) {
    // Subnormal; rounding up to 2^10 units lands exactly on the smallest normal.
    return sign | units;
  }
  if (units === 2 ** (FRACTION_BITS + 1)) {
    exponent++;
    units /= 2;
  }
  if (exponent > BIAS) return sign | 0x7c00;
  return sign | ((exponent + BIAS) << FRACTION_BITS) | (units - 2 ** FRACTION_BITS);
}

export type Half =
  | { kind: "nan" }
  | { kind: "infinity"; negative: boolean }
  | {
      kind: "finite";
      negative: boolean;
      subnormal: boolean;
      /** Stored exponent field, 0–30. */
      exponentField: number;
      /** Exponent actually applied: field − 15, or −14 for subnormals. */
      exponent: number;
      fraction: number;
      value: number;
    };

export function decodeHalf(bits: number): Half {
  const negative = (bits & 0x8000) !== 0;
  const exponentField = (bits >> FRACTION_BITS) & 0x1f;
  const fraction = bits & 0x3ff;
  if (exponentField === 0x1f) return fraction === 0 ? { kind: "infinity", negative } : { kind: "nan" };
  const subnormal = exponentField === 0;
  const exponent = subnormal ? 1 - BIAS : exponentField - BIAS;
  const significand = subnormal ? fraction : 2 ** FRACTION_BITS + fraction;
  const magnitude = significand * 2 ** (exponent - FRACTION_BITS);
  return { kind: "finite", negative, subnormal, exponentField, exponent, fraction, value: negative ? -magnitude : magnitude };
}

export function parseBits(pattern: number): boolean[] {
  return Array.from({ length: WIDTH }, (_, index) => ((pattern >> (WIDTH - 1 - index)) & 1) === 1);
}

export function packBits(bits: readonly boolean[]): number {
  return bits.reduce((total, on) => (total << 1) | (on ? 1 : 0), 0);
}

/* ---------- Exact decimals ---------- */

// BigInt() rather than literals such as 10n: the TypeScript target predates ES2020.
const [ZERO, ONE, TWO, FIVE, TEN] = [0, 1, 2, 5, 10].map(BigInt);

/** An exact decimal: digits × 10^-scale. */
type Decimal = { digits: bigint; scale: number };

export function parseDecimal(text: string): Decimal {
  const negative = text.startsWith("-");
  const [whole, part = ""] = text.replace("-", "").split(".");
  const digits = BigInt(whole + part);
  return { digits: negative ? -digits : digits, scale: part.length };
}

function rescale(decimal: Decimal, scale: number): bigint {
  return decimal.digits * TEN ** BigInt(scale - decimal.scale);
}

function formatDecimal({ digits, scale }: Decimal, separator: string): string {
  const negative = digits < ZERO;
  const padded = (negative ? -digits : digits).toString().padStart(scale + 1, "0");
  const whole = scale > 0 ? padded.slice(0, -scale) : padded;
  const part = (scale > 0 ? padded.slice(-scale) : "").replace(/0+$/, "");
  const text = part ? `${whole}${separator}${part}` : whole;
  return negative ? `−${text}` : text;
}

/** Exact value of a finite half as a decimal (every half is a finite binary fraction). */
export function exactValue(bits: number): Decimal {
  const half = decodeHalf(bits);
  if (half.kind !== "finite") throw new Error("Not a finite half");
  const significand = BigInt(half.subnormal ? half.fraction : 2 ** FRACTION_BITS + half.fraction);
  const power = half.exponent - FRACTION_BITS;
  const sign = half.negative ? -ONE : ONE;
  if (power >= 0) return { digits: sign * significand * TWO ** BigInt(power), scale: 0 };
  // m × 2^-k = m × 5^k / 10^k
  return { digits: sign * significand * FIVE ** BigInt(-power), scale: -power };
}

export function formatExact(bits: number, separator: string): string {
  return formatDecimal(exactValue(bits), separator);
}

/** |stored − intended|, exactly, as a decimal string. */
export function roundingError(bits: number, intended: string, separator: string): string {
  const stored = exactValue(bits);
  const target = parseDecimal(intended);
  const scale = Math.max(stored.scale, target.scale);
  const difference = rescale(stored, scale) - rescale(target, scale);
  return formatDecimal({ digits: difference < ZERO ? -difference : difference, scale }, separator);
}

/** Writes a decimal string from content ("0.1") with the reader's separator. */
export function formatInput(text: string, separator: string): string {
  return formatDecimal(parseDecimal(text), separator);
}

/** Exact sum of two decimal strings, as a decimal string with a dot. */
export function addDecimals(a: string, b: string): string {
  const left = parseDecimal(a);
  const right = parseDecimal(b);
  const scale = Math.max(left.scale, right.scale);
  return formatDecimal({ digits: rescale(left, scale) + rescale(right, scale), scale }, ".").replace("−", "-");
}

/**
 * The sum as a half-precision machine computes it: each operand is rounded to
 * half, then the exact sum of those halves is rounded again.
 */
export function halfSum(a: string, b: string): { result: number; expected: number } {
  const left = decodeHalf(toHalfBits(Number(a)));
  const right = decodeHalf(toHalfBits(Number(b)));
  if (left.kind !== "finite" || right.kind !== "finite") throw new Error("Operands must be finite");
  // Two halves add exactly in double precision, so only the final rounding remains.
  return { result: toHalfBits(left.value + right.value), expected: toHalfBits(Number(addDecimals(a, b))) };
}
