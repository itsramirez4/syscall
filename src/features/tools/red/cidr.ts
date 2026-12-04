import { octets } from "@/lib/math/ipv4";
import { subnetFacts } from "./calculator";

export const CIDR_FIRST = 8;
export const CIDR_LAST = 32;

/**
 * One row of the printable CIDR table, built from the same verified maths
 * as the calculator. `step` is the block size ("magic number") in the octet
 * where the mask stops being 255: subnets of this size start every `step`.
 */
export function cidrRow(prefix: number) {
  const facts = subnetFacts({ ip: 0, prefix });
  const octet = Math.ceil(prefix / 8);
  return {
    prefix,
    mask: facts.mask,
    wildcard: facts.wildcard,
    addresses: facts.addresses,
    hosts: facts.hosts,
    step: 256 - octets(facts.mask)[octet - 1],
    octet,
  };
}

export function cidrRows() {
  return Array.from({ length: CIDR_LAST - CIDR_FIRST + 1 }, (_, i) => cidrRow(CIDR_FIRST + i));
}
