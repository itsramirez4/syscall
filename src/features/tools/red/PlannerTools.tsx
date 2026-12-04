"use client";

import Link from "next/link";
import { interactive } from "@/features/nexora/story/Interactive";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { formatIp, maskFromPrefix } from "@/lib/math/ipv4";
import { parseCalcInput } from "./calculator";
import { Bits, Fact, useParamInput } from "./NetworkToolkit";
import styles from "./NetworkToolkit.module.css";
import { parseNetworks, summarize, type Block } from "./summary";
import { useFirstUse, type RedPage } from "./usage";
import { parseRequests, planVlsm } from "./vlsm";

type Copy = Dictionary["tools"]["red"];

/** Values rendered by the server (and without JavaScript) as a worked example. */
export const PLANNER_DEFAULTS = {
  network: "192.168.10.0/24",
  hosts: "Ventas 50\nRRHH 25\nWifi invitados 10\nEnlace 2",
  networks: "172.16.0.0/24\n172.16.1.0/24\n172.16.2.0/24\n172.16.3.0/24",
};

const cidr = (block: Block) => `${formatIp(block.network)}/${block.prefix}`;
const number = (n: number) => n.toLocaleString("es-ES");
const percent = (part: number, total: number) => new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 1 }).format(part / total);

/* ---------- VLSM ---------- */

export function VlsmCalculator({ copy, page = "propia", embedded = false }: { copy: Copy; page?: RedPage; embedded?: boolean }) {
  const c = copy.vlsm;
  const used = useFirstUse("vlsm", page);
  const [networkText, setNetworkText] = useParamInput("red", PLANNER_DEFAULTS.network, used);
  const [hostsText, setHostsText] = useParamInput("hosts", PLANNER_DEFAULTS.hosts, used);
  const parsedNetwork = parseCalcInput(networkText);
  const requests = parseRequests(hostsText);
  const network = "error" in parsedNetwork ? null : parsedNetwork;
  const plan = network && Array.isArray(requests) ? planVlsm(network.ip, network.prefix, requests) : null;
  const requestError = Array.isArray(requests) || requests.error === "empty" ? "" : requests.error === "tooMany" ? c.errors.tooMany : format(c.errors.line, { line: requests.line ?? 0, text: requests.text ?? "" });

  return (
    <div className={styles.tool}>
      <div className={styles.field}>
        <label htmlFor="vlsm-network" className={styles.label}>
          {c.networkLabel}
        </label>
        <input
          id="vlsm-network"
          className={styles.input}
          value={networkText}
          onChange={(event) => setNetworkText(event.target.value)}
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          aria-describedby="vlsm-network-help vlsm-network-error"
          aria-invalid={"error" in parsedNetwork && parsedNetwork.error !== "empty" ? true : undefined}
        />
        <p id="vlsm-network-help" className={styles.help}>
          {c.networkHelp}
        </p>
        <p id="vlsm-network-error" className={styles.error} role="status">
          {"error" in parsedNetwork && parsedNetwork.error !== "empty" ? copy.calc.errors[parsedNetwork.error] : ""}
        </p>
      </div>
      <div className={styles.field}>
        <label htmlFor="vlsm-hosts" className={styles.label}>
          {c.hostsLabel}
        </label>
        <textarea
          id="vlsm-hosts"
          className={`${styles.input} ${styles.textarea}`}
          value={hostsText}
          onChange={(event) => setHostsText(event.target.value)}
          rows={5}
          spellCheck={false}
          aria-describedby="vlsm-hosts-help vlsm-hosts-error"
          aria-invalid={requestError ? true : undefined}
        />
        <p id="vlsm-hosts-help" className={styles.help}>
          {c.hostsHelp}
        </p>
        <p id="vlsm-hosts-error" className={styles.error} role="status">
          {requestError}
        </p>
      </div>

      {plan && network ? (
        plan.ok ? (
          <>
            {plan.network !== network.ip ? <p className={styles.note}>{format(c.hostBits, { network: cidr(plan) })}</p> : null}
            <p className={styles.note} role="status">
              {format(c.fits, { used: number(plan.used), total: number(plan.total), percent: percent(plan.used, plan.total) })}
            </p>
            <div className={interactive.scroll} tabIndex={0} role="region" aria-label={c.tableLabel}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">{c.cols.name}</th>
                    <th scope="col">{c.cols.hosts}</th>
                    <th scope="col">{c.cols.network}</th>
                    <th scope="col">{c.cols.mask}</th>
                    <th scope="col">{c.cols.range}</th>
                    <th scope="col">{c.cols.broadcast}</th>
                    <th scope="col">{c.cols.usable}</th>
                  </tr>
                </thead>
                <tbody>
                  {plan.rows.map((row) => (
                    <tr key={row.index}>
                      <th scope="row">{row.name}</th>
                      <td>{number(row.hosts)}</td>
                      <td>
                        {formatIp(row.network)}/{row.prefix}
                      </td>
                      <td>{formatIp(maskFromPrefix(row.prefix))}</td>
                      <td>
                        {formatIp(row.network + 1)} – {formatIp(row.broadcast - 1)}
                      </td>
                      <td>{formatIp(row.broadcast)}</td>
                      <td>{number(row.usable)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.note}>
              <strong>{c.free}:</strong> {plan.free.length === 0 ? c.freeNone : format(c.freeBlocks, { blocks: plan.free.map(cidr).join(", ") })}
            </p>
            <p className={styles.help}>{c.order}</p>
          </>
        ) : (
          <div className={styles.note} role="status">
            <p>{format(c.noFit, { needed: number(plan.needed), prefix: plan.prefix, total: number(plan.total) })}</p>
            <p>{plan.suggestedPrefix === null ? c.suggestNone : format(c.suggest, { prefix: plan.suggestedPrefix })}</p>
          </div>
        )
      ) : null}
      {embedded ? null : (
        <p>
          <Link href="/tools/subnetting?tipo=vlsm">{c.trainer} →</Link>
        </p>
      )}
    </div>
  );
}

/* ---------- Route summary ---------- */

/** Rows shown in the bit-by-bit table: enough to see the pattern. */
const BINARY_ROWS = 16;

export function RouteSummary({ copy, page = "propia" }: { copy: Copy; page?: RedPage }) {
  const c = copy.summary;
  const used = useFirstUse("resumen", page);
  const [text, setText] = useParamInput("redes", PLANNER_DEFAULTS.networks, used);
  const parsed = parseNetworks(text);
  const networks = Array.isArray(parsed) ? parsed : null;
  const result = networks ? summarize(networks) : null;
  const error = Array.isArray(parsed) || parsed.error === "empty" ? "" : parsed.error === "tooMany" ? c.errors.tooMany : format(c.errors.line, { line: parsed.line, text: parsed.text });

  return (
    <div className={styles.tool}>
      <div className={styles.field}>
        <label htmlFor="summary-input" className={styles.label}>
          {c.label}
        </label>
        <textarea
          id="summary-input"
          className={`${styles.input} ${styles.textarea}`}
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={5}
          spellCheck={false}
          aria-describedby="summary-help summary-error"
          aria-invalid={error ? true : undefined}
        />
        <p id="summary-help" className={styles.help}>
          {c.help}
        </p>
        <p id="summary-error" className={styles.error} role="status">
          {error}
        </p>
      </div>

      {result && networks ? (
        <>
          <dl className={styles.facts}>
            <Fact label={c.route} value={cidr(result.summary)} strong />
            <Fact label={c.mask} value={formatIp(maskFromPrefix(result.summary.prefix))} />
            <Fact label={c.wildcard} value={formatIp(~maskFromPrefix(result.summary.prefix) >>> 0)} />
            <Fact label={c.bits} value={String(result.summary.prefix)} />
          </dl>
          {networks.some((block) => block.hostBits) ? <p className={styles.note}>{c.hostBits}</p> : null}
          <p className={result.isExact ? styles.note : `${styles.note} ${styles.warnNote}`} role="status">
            {result.isExact ? c.exact : format(c.inexact, { extra: number(result.size - result.covered) })}
          </p>

          <div className={interactive.scroll} tabIndex={0} role="region" aria-label={c.binaryTitle}>
            <table className={styles.binary}>
              <caption className={styles.caption}>{c.binaryTitle}</caption>
              <tbody>
                {networks.slice(0, BINARY_ROWS).map((block, index) => (
                  <tr key={`${block.network}-${block.prefix}-${index}`}>
                    <th scope="row">{cidr(block)}</th>
                    <td>
                      <Bits value={block.network} prefix={result.summary.prefix} />
                    </td>
                  </tr>
                ))}
                <tr className={styles.summaryRow}>
                  <th scope="row">{cidr(result.summary)}</th>
                  <td>
                    <Bits value={result.summary.network} prefix={result.summary.prefix} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {networks.length > BINARY_ROWS ? <p className={styles.help}>{format(c.binaryMore, { shown: BINARY_ROWS, total: networks.length })}</p> : null}
          <p className={styles.help}>{format(c.explain, { bits: result.summary.prefix })}</p>

          {result.isExact ? null : (
            <div className={styles.grid2}>
              <div>
                <h3 className={styles.faqQuestion}>{c.gapsTitle}</h3>
                <ul className={styles.blockList}>
                  {result.gaps.slice(0, 32).map((block) => (
                    <li key={block.network}>{cidr(block)}</li>
                  ))}
                </ul>
                {result.gaps.length > 32 ? <p className={styles.help}>{format(c.more, { n: result.gaps.length - 32 })}</p> : null}
              </div>
              <div>
                <h3 className={styles.faqQuestion}>{c.exactTitle}</h3>
                <ul className={styles.blockList}>
                  {result.exact.slice(0, 32).map((block) => (
                    <li key={block.network}>{cidr(block)}</li>
                  ))}
                </ul>
                {result.exact.length > 32 ? <p className={styles.help}>{format(c.more, { n: result.exact.length - 32 })}</p> : null}
              </div>
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}
