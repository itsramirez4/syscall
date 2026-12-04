"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useHydrated } from "@/components/hooks/useHydrated";
import { interactive } from "@/features/nexora/story/Interactive";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { formatIp, toBinary } from "@/lib/math/ipv4";
import { SPLIT_LIMIT, addressKind, ipClass, parseCalcInput, splitSubnets, subnetFacts } from "./calculator";
import { bases, formatNumber, groupedBinary, ipNotations, parseAnyIp, parseNumber, type Base } from "./convert";
import {
  addressCount,
  compressIpv6,
  eui64Mac,
  expandIpv6,
  groupDigits,
  interfaceId,
  ipv6Kind,
  lastOf,
  multicastScope,
  networkOf,
  parseIpv6Input,
  reversePointer,
  splitIpv6,
  type Ipv6Input,
} from "./ipv6";
import { findVendor, macFacts, parseMac, vendorLookup } from "./mac";
import { mainNumber } from "./portPages";
import { portDescriptions } from "./portDescriptions";
import { portRange, portTags, ports, searchPorts } from "./ports";
import styles from "./NetworkToolkit.module.css";
import { useFirstUse, type RedPage } from "./usage";

type Copy = Dictionary["tools"]["red"];

/** Values used before hydration (and without JavaScript): the server renders them as a worked example. */
export const DEFAULTS = { ip: "192.168.1.10/24", ipv6: "2001:db8:acad:10::1/64", mac: "B8:27:EB:12:34:56", port: "", number: "192", anyIp: "192.168.1.10" };

/** ?ip=…, ?mac=… or ?puerto=… prefill a tool, so a video can link straight to an example. */
function fromUrl(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  return new URLSearchParams(window.location.search).get(name)?.slice(0, 100) ?? fallback;
}

/** Keeps ?name=value in the address bar, so the current example can be shared. */
function writeParam(name: string, value: string) {
  try {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  } catch {
    // Sandboxed frames may refuse; nothing breaks.
  }
}

/** A text input whose value comes from the URL once hydrated. */
export function useParamInput(name: string, fallback: string, used: () => void) {
  const hydrated = useHydrated();
  const [value, setValue] = useState(() => fromUrl(name, fallback));
  // Arriving through a direct link (?ip=…) is a use of the tool.
  useEffect(() => {
    if (hydrated && fromUrl(name, "") !== "") used();
  }, [hydrated, name, used]);
  return [hydrated ? value : fallback, (next: string) => {
    used();
    setValue(next);
    writeParam(name, next);
  }] as const;
}

/* ---------- Subnet calculator ---------- */

export function SubnetCalculator({ copy, page = "navaja" }: { copy: Copy; page?: RedPage }) {
  const used = useFirstUse("subredes", page);
  const c = copy.calc;
  const [text, setText] = useParamInput("ip", DEFAULTS.ip, used);
  const [splitTo, setSplitTo] = useState<number | null>(null);
  const parsed = parseCalcInput(text);
  const input = "error" in parsed ? null : parsed;
  const facts = input ? subnetFacts(input) : null;
  const kind = input ? addressKind(input.ip) : null;
  const target = facts && splitTo !== null && splitTo > facts.prefix ? splitTo : facts ? Math.min(32, facts.prefix + 2) : 32;
  const split = facts && facts.prefix < 32 ? splitSubnets(facts.network, facts.prefix, target) : null;

  return (
    <div className={styles.tool}>
      <div className={styles.field}>
        <label htmlFor="calc-input" className={styles.label}>
          {c.inputLabel}
        </label>
        <input
          id="calc-input"
          className={styles.input}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="192.168.1.10/24"
          inputMode="decimal"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-describedby="calc-help calc-error"
          aria-invalid={"error" in parsed && parsed.error !== "empty" ? true : undefined}
        />
        <p id="calc-help" className={styles.help}>
          {c.inputHelp}
        </p>
        <p id="calc-error" className={styles.error} role="status">
          {"error" in parsed && parsed.error !== "empty" ? c.errors[parsed.error] : ""}
        </p>
      </div>

      {input && facts && kind ? (
        <>
          <dl className={styles.facts}>
            <Fact label={c.network} value={`${formatIp(facts.network)}/${facts.prefix}`} strong />
            <Fact label={c.mask} value={`${formatIp(facts.mask)} (/${facts.prefix})`} />
            <Fact label={c.wildcard} value={formatIp(facts.wildcard)} />
            <Fact label={c.broadcast} value={facts.prefix >= 31 ? c.notApplicable : formatIp(facts.broadcast)} />
            <Fact label={c.range} value={`${formatIp(facts.firstHost)} – ${formatIp(facts.lastHost)}`} />
            <Fact label={c.hosts} value={facts.hosts.toLocaleString("es-ES")} />
            <Fact label={c.addresses} value={facts.addresses.toLocaleString("es-ES")} />
            <Fact
              label={c.kind}
              value={kind.cidr ? `${c.kinds[kind.kind]} · ${kind.cidr} (${kind.rfc})` : c.kinds[kind.kind]}
            />
            <Fact label={c.class} value={format(c.classValue, { cls: ipClass(input.ip) })} />
          </dl>
          <p className={styles.note}>{c.roles[facts.role]}</p>

          <div className={interactive.scroll} tabIndex={0} role="region" aria-label={c.binaryTitle}>
            <table className={styles.binary}>
              <caption className={styles.caption}>{c.binaryTitle}</caption>
              <tbody>
                {[
                  { label: c.binaryIp, value: input.ip },
                  { label: c.mask, value: facts.mask },
                  { label: c.network, value: facts.network },
                ].map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>
                      <Bits value={row.value} prefix={facts.prefix} />
                    </td>
                    <td className={styles.muted}>{formatIp(row.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {split ? (
            <div className={styles.split}>
              <label className={styles.inline}>
                <span>{c.splitLabel}</span>
                <select className={styles.select} value={target} onChange={(event) => {
                    used();
                    setSplitTo(Number(event.target.value));
                  }}>
                  {Array.from({ length: 32 - facts.prefix }, (_, i) => facts.prefix + 1 + i).map((prefix) => (
                    <option key={prefix} value={prefix}>
                      /{prefix}
                    </option>
                  ))}
                </select>
              </label>
              <p className={styles.note}>
                {format(c.splitCount, {
                  count: split.count.toLocaleString("es-ES"),
                  prefix: target,
                  hosts: (target >= 31 ? 2 ** (32 - target) : 2 ** (32 - target) - 2).toLocaleString("es-ES"),
                })}
                {split.count > SPLIT_LIMIT ? ` ${format(c.splitLimit, { shown: SPLIT_LIMIT })}` : ""}
              </p>
              <div className={interactive.scroll} tabIndex={0} role="region" aria-label={c.splitLabel}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">{c.network}</th>
                      <th scope="col">{c.range}</th>
                      <th scope="col">{c.broadcast}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {split.subnets.map((subnet, i) => {
                      const small = target >= 31;
                      return (
                        <tr key={subnet.network}>
                          <td>{i + 1}</td>
                          <td>
                            {formatIp(subnet.network)}/{target}
                          </td>
                          <td>
                            {small
                              ? `${formatIp(subnet.network)} – ${formatIp(subnet.broadcast)}`
                              : `${formatIp(subnet.network + 1)} – ${formatIp(subnet.broadcast - 1)}`}
                          </td>
                          <td>{small ? c.notApplicable : formatIp(subnet.broadcast)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/* ---------- IPv6 calculator ---------- */

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** 64 → "2⁶⁴". */
function powerOfTwo(exponent: number): string {
  return `2${String(exponent)
    .split("")
    .map((digit) => SUPERSCRIPT[Number(digit)])
    .join("")}`;
}

export function Ipv6Calculator({ copy, page = "navaja" }: { copy: Copy; page?: RedPage }) {
  const used = useFirstUse("ipv6", page);
  const c = copy.ipv6;
  const [text, setText] = useParamInput("ipv6", DEFAULTS.ipv6, used);
  const [splitTo, setSplitTo] = useState<number | null>(null);
  const parsed = parseIpv6Input(text);
  const input = "error" in parsed ? null : parsed;

  return (
    <div className={styles.tool}>
      <div className={styles.field}>
        <label htmlFor="ipv6-input" className={styles.label}>
          {c.inputLabel}
        </label>
        <input
          id="ipv6-input"
          className={styles.input}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="2001:db8:acad:10::1/64"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-describedby="ipv6-help ipv6-error"
          aria-invalid={"error" in parsed && parsed.error !== "empty" ? true : undefined}
        />
        <p id="ipv6-help" className={styles.help}>
          {c.inputHelp}
        </p>
        <p id="ipv6-error" className={styles.error} role="status">
          {"error" in parsed && parsed.error !== "empty" ? c.errors[parsed.error] : ""}
        </p>
      </div>
      {input ? (
        <Ipv6Result
          input={input}
          copy={copy}
          splitTo={splitTo}
          onSplit={(prefix) => {
            used();
            setSplitTo(prefix);
          }}
        />
      ) : null}
    </div>
  );
}

function Ipv6Result({
  input,
  copy,
  splitTo,
  onSplit,
}: {
  input: Ipv6Input;
  copy: Copy;
  splitTo: number | null;
  onSplit: (prefix: number) => void;
}) {
  const c = copy.ipv6;
  const { address, prefix, zone } = input;
  const network = networkOf(address, prefix);
  const kind = ipv6Kind(address);
  const scope = multicastScope(address);
  const mac = eui64Mac(address);
  const kindLabel =
    scope !== null
      ? format(c.multicastScope, { scope: c.scopes[String(scope) as keyof typeof c.scopes] ?? String(scope) })
      : c.kinds[kind.kind];
  const target = splitTo !== null && splitTo > prefix ? splitTo : Math.min(128, prefix + 4);
  const split = prefix < 128 ? splitIpv6(address, prefix, target) : null;
  const groups = expandIpv6(address).split(":");
  const full = Math.floor(prefix / 4);

  return (
    <>
      <dl className={styles.facts}>
        <Fact label={c.network} value={`${compressIpv6(network)}/${prefix}`} strong />
        <Fact label={c.compressed} value={compressIpv6(address)} />
        <div className={`${styles.fact} ${styles.wide}`}>
          <dt>{c.expanded}</dt>
          <dd>{expandIpv6(address)}</dd>
        </div>
        <Fact label={c.first} value={compressIpv6(network)} />
        <Fact label={c.last} value={compressIpv6(lastOf(address, prefix))} />
        <div className={`${styles.fact} ${styles.wide}`}>
          <dt>{c.total}</dt>
          <dd>{`${powerOfTwo(128 - prefix)} = ${groupDigits(addressCount(prefix))}`}</dd>
        </div>
        {prefix < 64 ? (
          <div className={`${styles.fact} ${styles.wide}`}>
            <dt>{c.lans}</dt>
            <dd>{`${powerOfTwo(64 - prefix)} = ${groupDigits(addressCount(prefix + 64))}`}</dd>
          </div>
        ) : null}
        <Fact label={c.kind} value={kind.range ? `${kindLabel} · ${kind.range}` : kindLabel} />
        <Fact label={c.interfaceId} value={interfaceId(address)} />
        {mac ? (
          <div className={styles.fact}>
            <dt>{c.eui64}</dt>
            <dd>
              <Link href={`/tools/fabricante-mac?mac=${mac}`}>{mac}</Link>
            </dd>
          </div>
        ) : null}
        <div className={`${styles.fact} ${styles.wide}`}>
          <dt>{c.ptr}</dt>
          <dd>{reversePointer(address)}</dd>
        </div>
      </dl>
      {zone ? <p className={styles.note}>{format(c.zoneNote, { zone })}</p> : null}
      <p className={styles.note}>{prefix > 64 ? c.longPrefixNote : prefix === 64 ? c.lanNote : c.noBroadcast}</p>

      <div>
        <p className={styles.caption}>{c.nibblesTitle}</p>
        <p className={styles.nibbles}>
          {groups.map((group, g) => (
            <span key={g}>
              <span className={styles.group}>
                {group.split("").map((char, n) => {
                  const index = g * 4 + n;
                  const cls = index < full ? styles.on : index === full && prefix % 4 !== 0 ? styles.partial : styles.off;
                  return (
                    <span key={n} className={cls}>
                      {char}
                    </span>
                  );
                })}
              </span>
              {g < 7 ? (
                <>
                  :<wbr />
                </>
              ) : null}
            </span>
          ))}
        </p>
        {prefix % 4 !== 0 ? <p className={styles.help}>{c.partialNote}</p> : null}
      </div>

      {split ? (
        <div className={styles.split}>
          <label className={styles.inline}>
            <span>{c.splitLabel}</span>
            <select className={styles.select} value={target} onChange={(event) => onSplit(Number(event.target.value))}>
              {Array.from({ length: 128 - prefix }, (_, i) => prefix + 1 + i).map((option) => (
                <option key={option} value={option}>
                  /{option}
                </option>
              ))}
            </select>
          </label>
          <p className={styles.note}>
            {format(c.splitCount, { count: groupDigits(split.count), prefix: target })}
            {split.count > BigInt(split.first.length) ? ` ${format(c.splitShown, { shown: split.first.length })}` : ""}
          </p>
          <div className={interactive.scroll} tabIndex={0} role="region" aria-label={c.splitRegion}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">{c.network}</th>
                  <th scope="col">{c.last}</th>
                </tr>
              </thead>
              <tbody>
                {split.first.map((subnet, i) => (
                  <tr key={subnet.toString()}>
                    <td>{i + 1}</td>
                    <td>
                      {compressIpv6(subnet)}/{target}
                    </td>
                    <td>{compressIpv6(lastOf(subnet, target))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function Fact({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={styles.fact}>
      <dt>{label}</dt>
      <dd className={strong ? styles.strong : undefined}>{value}</dd>
    </div>
  );
}

export function Bits({ value, prefix }: { value: number; prefix: number }) {
  let bit = 0;
  return (
    <span className={styles.bits}>
      {[...toBinary(value)].map((char, index) =>
        char === "." ? (
          <span key={index} className={styles.muted}>
            .
          </span>
        ) : (
          <span key={index} className={bit++ < prefix ? styles.netBit : styles.hostBit}>
            {char}
          </span>
        ),
      )}
    </span>
  );
}

/* ---------- MAC vendor ---------- */

type VendorState = { mac: string; status: "loading" | "found" | "none" | "error"; vendor?: string; prefixLength?: number };

export function MacLookup({ copy, page = "navaja" }: { copy: Copy; page?: RedPage }) {
  const used = useFirstUse("mac", page);
  const m = copy.mac;
  const hydrated = useHydrated();
  const [text, setText] = useParamInput("mac", DEFAULTS.mac, used);
  const bytes = parseMac(text);
  const facts = bytes ? macFacts(bytes) : null;
  const [vendor, setVendor] = useState<VendorState | null>(null);
  const key = facts?.formats.colon ?? "";

  // Fetch the vendor file for this MAC's first three hex digits (a few KB, cached by the browser).
  // Local and group (multicast) addresses have no vendor: nothing to fetch.
  useEffect(() => {
    if (!hydrated || !facts || facts.local || facts.multicast) return;
    const { file, keys } = vendorLookup(facts);
    let cancelled = false;
    fetch(`/oui/${file}.json`)
      .then((response) => (response.status === 404 ? {} : response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((shard: Record<string, string>) => {
        if (cancelled) return;
        const found = findVendor(shard, keys);
        setVendor(found ? { mac: key, status: "found", ...found } : { mac: key, status: "none" });
      })
      .catch(() => !cancelled && setVendor({ mac: key, status: "error" }));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` identifies the MAC
  }, [hydrated, key]);

  const current = vendor && vendor.mac === key ? vendor : null;
  const ieeeBlock = current?.status === "found" && current.vendor === "IEEE Registration Authority";

  return (
    <div className={styles.tool}>
      <div className={styles.field}>
        <label htmlFor="mac-input" className={styles.label}>
          {m.inputLabel}
        </label>
        <input
          id="mac-input"
          className={styles.input}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="00:1A:2B:3C:4D:5E"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-describedby="mac-help mac-error"
          aria-invalid={text.trim() && !facts ? true : undefined}
        />
        <p id="mac-help" className={styles.help}>
          {m.inputHelp}
        </p>
        <p id="mac-error" className={styles.error} role="status">
          {text.trim() && !facts ? m.invalid : ""}
        </p>
      </div>

      {facts ? (
        <>
          <dl className={styles.facts}>
            <div className={`${styles.fact} ${styles.wide}`}>
              <dt>{m.vendor}</dt>
              <dd className={styles.strong} aria-live="polite">
                {!hydrated
                  ? m.vendorNoScript
                  : facts.multicast
                    ? m.vendorGroup
                    : facts.local
                      ? m.vendorLocal
                      : !current
                    ? m.vendorLoading
                    : current.status === "found"
                      ? ieeeBlock
                        ? m.vendorIeee
                        : current.vendor
                      : current.status === "none"
                        ? m.vendorNone
                        : m.vendorError}
              </dd>
            </div>
            <Fact label={m.type} value={facts.broadcast ? m.broadcast : facts.multicast ? m.multicast : m.unicast} />
            <Fact label={m.admin} value={facts.local ? m.local : m.global} />
            <Fact label={m.colon} value={facts.formats.colon} />
            <Fact label={m.hyphen} value={facts.formats.hyphen} />
            <Fact label={m.cisco} value={facts.formats.cisco} />
            <Fact label={m.bare} value={facts.formats.bare} />
          </dl>
          <p className={styles.note}>{facts.local ? m.localNote : m.globalNote}</p>
          <p className={styles.note}>
            {format(m.bitsNote, {
              first: facts.formats.bare.slice(0, 2),
              bits: facts.bytes[0].toString(2).padStart(8, "0"),
              ig: facts.multicast ? 1 : 0,
              ul: facts.local ? 1 : 0,
            })}
          </p>
        </>
      ) : null}
      <p className={styles.source}>{m.source}</p>
    </div>
  );
}

/* ---------- Ports ---------- */

export function PortList({ copy, page = "navaja" }: { copy: Copy; page?: RedPage }) {
  const used = useFirstUse("puertos", page);
  const p = copy.ports;
  const [query, setQuery] = useParamInput("puerto", DEFAULTS.port, used);
  const [tag, setTag] = useState<string>("");
  const results = searchPorts(query, portDescriptions, tag || undefined);
  const number = /^\d+$/.test(query.trim()) ? Number(query.trim()) : null;
  const range = number === null ? null : portRange(number);

  return (
    <div className={styles.tool}>
      <div className={styles.searchRow}>
        <div className={styles.field}>
          <label htmlFor="port-search" className={styles.label}>
            {p.searchLabel}
          </label>
          <input
            id="port-search"
            className={styles.input}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={p.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <label className={styles.field}>
          <span className={styles.label}>{p.tagLabel}</span>
          <select className={styles.select} value={tag} onChange={(event) => {
              used();
              setTag(event.target.value);
            }}>
            <option value="">{p.allTags}</option>
            {portTags.map((t) => (
              <option key={t} value={t}>
                {p.tags[t]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className={styles.note} role="status">
        {number !== null
          ? range
            ? `${format(p.rangeOf, { port: number, range: p.ranges[range] })}${results.length === 0 ? ` ${p.notInList}` : ""}`
            : p.outOfRange
          : format(p.count, { n: results.length, total: ports.length })}
      </p>
      <div className={interactive.scroll} tabIndex={0} role="region" aria-label={p.tableLabel}>
        <table className={`${styles.table} ${styles.ports}`}>
          <thead>
            <tr>
              <th scope="col">{p.port}</th>
              <th scope="col">{p.transport}</th>
              <th scope="col">{p.service}</th>
              <th scope="col">{p.what}</th>
            </tr>
          </thead>
          <tbody>
            {results.map((port) => (
              <tr key={port.id}>
                <td className={styles.portNumber}>
                  <Link href={`/tools/puertos/${mainNumber(port)}`}>{port.to ? `${port.port}–${port.to}` : port.port}</Link>
                </td>
                <td>{port.transport}</td>
                <th scope="row">
                  {port.name}
                  {port.default ? <span className={styles.tag}>{p.defaultTag}</span> : null}
                  {port.risky ? <span className={`${styles.tag} ${styles.warn}`}>{p.riskyTag}</span> : null}
                </th>
                <td>{portDescriptions[port.id]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.source}>{p.source}</p>
    </div>
  );
}

/* ---------- Converters ---------- */

export function Converters({ copy, page = "navaja" }: { copy: Copy; page?: RedPage }) {
  const used = useFirstUse("conversores", page);
  const v = copy.convert;
  const hydrated = useHydrated();
  const [edited, setEdited] = useState<{ base: Base; text: string }>({ base: "dec", text: DEFAULTS.number });
  const [ipText, setIpText] = useState(DEFAULTS.anyIp);
  const source = hydrated ? edited : { base: "dec" as Base, text: DEFAULTS.number };
  const value = parseNumber(source.text, source.base);
  const ip = parseAnyIp(hydrated ? ipText : DEFAULTS.anyIp);
  const notations = ip === null ? null : ipNotations(ip);

  return (
    <div className={styles.tool}>
      <h3 className={styles.subTitle}>{v.numbersTitle}</h3>
      <div className={styles.bases}>
        {(Object.keys(bases) as Base[]).map((base) => {
          const shown = source.base === base ? source.text : value === null ? "" : formatNumber(value, base);
          const invalid = source.base === base && source.text.trim() !== "" && value === null;
          return (
            <div key={base} className={styles.field}>
              <label htmlFor={`base-${base}`} className={styles.label}>
                {v.bases[base]}
              </label>
              <input
                id={`base-${base}`}
                className={styles.input}
                value={shown}
                onChange={(event) => {
                  used();
                  setEdited({ base, text: event.target.value });
                }}
                inputMode={base === "dec" || base === "bin" || base === "oct" ? "numeric" : "text"}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                aria-invalid={invalid ? true : undefined}
                aria-describedby={invalid ? `base-${base}-error` : undefined}
              />
              {invalid ? (
                <p id={`base-${base}-error`} className={styles.error}>
                  {v.invalid[base]}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
      {value !== null ? (
        <p className={styles.note}>
          {format(v.grouped, { bits: groupedBinary(value), count: value.toString(2).length })}
        </p>
      ) : null}

      <h3 className={styles.subTitle}>{v.ipTitle}</h3>
      <div className={styles.field}>
        <label htmlFor="any-ip" className={styles.label}>
          {v.ipLabel}
        </label>
        <input
          id="any-ip"
          className={styles.input}
          value={hydrated ? ipText : DEFAULTS.anyIp}
          onChange={(event) => {
            used();
            setIpText(event.target.value);
          }}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-describedby="any-ip-help any-ip-error"
          aria-invalid={notations === null && ipText.trim() ? true : undefined}
        />
        <p id="any-ip-help" className={styles.help}>
          {v.ipHelp}
        </p>
        <p id="any-ip-error" className={styles.error} role="status">
          {notations === null && ipText.trim() ? v.ipInvalid : ""}
        </p>
      </div>
      {notations ? (
        <dl className={styles.facts}>
          <Fact label={v.dotted} value={notations.dotted} />
          <Fact label={v.integer} value={notations.integer} />
          <Fact label={v.hex} value={notations.hex} />
          <Fact label={v.hexDotted} value={notations.hexDotted} />
          <div className={`${styles.fact} ${styles.wide}`}>
            <dt>{v.binary}</dt>
            <dd>{notations.binary}</dd>
          </div>
        </dl>
      ) : null}
    </div>
  );
}
