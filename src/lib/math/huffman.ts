/** Pure Huffman coder for the huffman story block (validation, static and interactive states). */

/** Longest message the block accepts, in characters (code points). */
export const MAX_MESSAGE = 120;

/** Bits per character of a plain one-byte encoding, the baseline the block compares against. */
export const PLAIN_BITS = 8;

export type HuffmanSymbol = { symbol: string; count: number; code: string };

export type HuffmanResult = {
  /** Distinct symbols, most frequent first; ties keep the order of first appearance. */
  symbols: HuffmanSymbol[];
  /** Number of characters in the message. */
  length: number;
  /** Code of each character of the message, in order. */
  encoded: string[];
  huffmanBits: number;
  /** Bits per symbol of the shortest fixed-length code for these symbols (at least 1). */
  fixedWidth: number;
  fixedBits: number;
  plainBits: number;
  /** Shannon entropy of the message's symbol frequencies, in bits per character. */
  entropy: number;
};

/** Characters as the reader sees them: code points, not UTF-16 units. */
export function characters(text: string): string[] {
  return Array.from(text);
}

type Node = { weight: number; id: number; symbol?: string; children?: [Node, Node] };

/**
 * Builds the Huffman code of a message from its own symbol frequencies.
 *
 * Deterministic, so the server and the client render the same code: leaves are
 * numbered in table order and merged nodes after them; the two lightest nodes
 * (lowest id on ties) are joined, the first taking "0" and the second "1". For
 * Shannon's example (AAAABBCD) this gives his code: A 0, B 10, C 110, D 111.
 */
export function huffmanCode(text: string): HuffmanResult {
  const chars = characters(text);
  const counts = new Map<string, number>();
  for (const char of chars) counts.set(char, (counts.get(char) ?? 0) + 1);
  // Map iteration follows first appearance, and sort is stable.
  const ordered = [...counts].sort((a, b) => b[1] - a[1]);

  const codes = new Map<string, string>();
  if (ordered.length === 1) {
    codes.set(ordered[0][0], "0");
  } else if (ordered.length > 1) {
    let queue: Node[] = ordered.map(([symbol, weight], id) => ({ weight, id, symbol }));
    let nextId = queue.length;
    while (queue.length > 1) {
      queue.sort((a, b) => a.weight - b.weight || a.id - b.id);
      const [first, second, ...rest] = queue;
      queue = [...rest, { weight: first.weight + second.weight, id: nextId++, children: [first, second] }];
    }
    const assign = (node: Node, prefix: string) => {
      if (node.children) {
        assign(node.children[0], `${prefix}0`);
        assign(node.children[1], `${prefix}1`);
      } else if (node.symbol !== undefined) {
        codes.set(node.symbol, prefix);
      }
    };
    assign(queue[0], "");
  }

  const symbols = ordered.map(([symbol, count]) => ({ symbol, count, code: codes.get(symbol)! }));
  const length = chars.length;
  const fixedWidth = Math.max(1, Math.ceil(Math.log2(Math.max(1, symbols.length))));
  const entropy = symbols.reduce((sum, { count }) => {
    const p = count / length;
    return sum - p * Math.log2(p);
  }, 0);

  return {
    symbols,
    length,
    encoded: chars.map((char) => codes.get(char)!),
    huffmanBits: symbols.reduce((sum, { count, code }) => sum + count * code.length, 0),
    fixedWidth,
    fixedBits: fixedWidth * length,
    plainBits: PLAIN_BITS * length,
    // `+ 0` turns the -0 of a one-symbol message into 0.
    entropy: entropy + 0,
  };
}

/** Up to two decimals, without trailing zeros, with the UI's decimal separator. */
export function formatBits(value: number, decimal: string): string {
  const rounded = Math.round(value * 100) / 100;
  return String(rounded + 0).replace(".", decimal);
}
