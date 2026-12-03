// Builds the MAC vendor lookup data for /tools/navaja-suiza from the IEEE
// registry (packaged by `oui-data`, BSD-2-Clause, © silverwind).
//
// Output: public/oui/XXX.json, one small file per first three hex digits of the
// MAC (4096 files, empty where nothing is registered), so the browser
// downloads at most a few KB per lookup. Keys are the rest of the assignment prefix (3, 4 or 6
// hex digits for MA-L, MA-M and MA-S blocks); values are the vendor name (the
// first line of the IEEE entry, no postal address).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
// The package only exports its main entry (index.json); resolve that.
const source = require.resolve("oui-data");
const registry = JSON.parse(readFileSync(source, "utf8"));
const { version } = JSON.parse(readFileSync(join(dirname(source), "package.json"), "utf8"));
const license = readFileSync(join(dirname(source), "LICENSE"), "utf8");

const out = join(process.cwd(), "public", "oui");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const shards = new Map();
let count = 0;
for (const [prefix, entry] of Object.entries(registry)) {
  if (!/^[0-9A-F]{6}([0-9A-F]|[0-9A-F]{3})?$/.test(prefix)) throw new Error(`Unexpected OUI prefix: ${prefix}`);
  const vendor = String(entry).split("\n")[0].trim();
  if (!vendor) continue;
  const first = prefix.slice(0, 3);
  if (!shards.has(first)) shards.set(first, {});
  shards.get(first)[prefix.slice(3)] = vendor;
  count++;
}

// Every range gets a file, empty ones included, so a lookup never hits a 404.
for (let n = 0; n < 4096; n++) {
  const first = n.toString(16).toUpperCase().padStart(3, "0");
  writeFileSync(join(out, `${first}.json`), JSON.stringify(shards.get(first) ?? {}));
}
writeFileSync(join(out, "meta.json"), JSON.stringify({ source: "IEEE Registration Authority via oui-data", version, entries: count, shards: shards.size }));
writeFileSync(join(out, "LICENSE.txt"), `MAC vendor data: IEEE Registration Authority, packaged by oui-data ${version}.\n\n${license}`);
console.log(`[oui] ${count} assignments written to public/oui (oui-data ${version})`);
