"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import type { ClientIp } from "./clientIp";
import styles from "./NetworkToolkit.module.css";
import { useFirstUse } from "./usage";

type State = { status: "loading" } | { status: "error" } | ({ status: "ok" } & ClientIp);

/** Asks /api/mi-ip for the visitor's public IP and shows it, with copy and analyse buttons. */
export function MyIp({ copy }: { copy: Dictionary["tools"]["red"]["miIp"] }) {
  const used = useFirstUse("miip", "propia");
  const [state, setState] = useState<State>({ status: "loading" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/mi-ip", { cache: "no-store" })
      .then((response) => (response.ok ? (response.json() as Promise<Partial<ClientIp>>) : Promise.reject(new Error(String(response.status)))))
      .then((data) => {
        if (cancelled) return;
        if (data.ip && (data.version === 4 || data.version === 6)) {
          used();
          setState({ status: "ok", ip: data.ip, version: data.version });
        } else {
          setState({ status: "error" });
        }
      })
      .catch(() => !cancelled && setState({ status: "error" }));
    return () => {
      cancelled = true;
    };
  }, [used]);

  const analyze =
    state.status === "ok"
      ? state.version === 4
        ? `/tools/calculadora-subredes?ip=${encodeURIComponent(state.ip)}`
        : `/tools/calculadora-ipv6?ipv6=${encodeURIComponent(state.ip)}`
      : null;

  return (
    <div className={`${styles.tool} ${styles.myIp}`}>
      <p className={styles.label} id="my-ip-label">
        {copy.label}
      </p>
      <p className={styles.myIpValue} aria-labelledby="my-ip-label" role="status">
        {state.status === "ok" ? state.ip : state.status === "loading" ? copy.loading : copy.error}
      </p>
      {state.status === "ok" ? (
        <div className={styles.myIpActions}>
          <span className={styles.tag}>{format(copy.version, { v: state.version })}</span>
          <button
            type="button"
            className={styles.printButton}
            onClick={() => {
              void navigator.clipboard?.writeText(state.ip).then(() => setCopied(true), () => {});
            }}
          >
            {copied ? copy.copied : copy.copy}
          </button>
          {analyze ? <Link href={analyze}>{copy.analyze} →</Link> : null}
        </div>
      ) : null}
    </div>
  );
}
