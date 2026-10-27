"use client";

import { useId, useState, useSyncExternalStore } from "react";
import type { KeyExchangeBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import { modPow } from "@/lib/math/modular";
import styles from "./KeyExchange.module.css";

export type KeyExchangeLabels = {
  publicParams: string;
  secret: string;
  private: string;
  sends: string;
  computes: string;
  channel: string;
  eavesdropper: string;
  match: string;
  noScript: string;
};

type Side = { id: "alice" | "bob"; party: KeyExchangeBlock["alice"]; secret: number; sent: number; received: number };

const subscribe = () => () => {};

/** "5⁶ mod 23 = 8", with the exponent as a superscript. */
function Power({ base, exponent, modulus, result }: { base: number; exponent: number; modulus: number; result: number }) {
  return (
    <span className={styles.formula}>
      {base}
      <sup>{exponent}</sup> mod {modulus} = <strong>{result}</strong>
    </span>
  );
}

/**
 * Diffie–Hellman key exchange with small numbers. Each party picks a secret
 * exponent, publishes g^secret mod p and combines the other's public value
 * with its own secret; both arrive at the same key, which never crosses the
 * channel.
 *
 * Progressive enhancement, as in DefinitionExplorer: before hydration (and
 * without JavaScript) the secrets are plain text and the whole worked example
 * is shown; the sliders appear once React has hydrated.
 */
export function KeyExchange({ block, labels }: { block: KeyExchangeBlock; labels: KeyExchangeLabels }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [secrets, setSecrets] = useState({ alice: block.alice.secret, bob: block.bob.secret });
  const baseId = useId();
  const { prime: p, generator: g } = block;
  const a = hydrated ? secrets.alice : block.alice.secret;
  const b = hydrated ? secrets.bob : block.bob.secret;
  const publicA = modPow(g, a, p);
  const publicB = modPow(g, b, p);
  const key = modPow(publicB, a, p);


  const renderParty = ({ id, party, secret, sent, received }: Side) => {
    const inputId = `${baseId}-${id}`;
    return (
      <section className={styles.party} data-side={id} aria-label={party.name}>
        <p className={styles.name}>{party.name}</p>

        <div className={styles.secret}>
          <span className={styles.badge}>{labels.private}</span>
          {hydrated ? (
            <>
              <label htmlFor={inputId} className={styles.secretLabel}>
                {format(labels.secret, { name: party.name })}: <strong>{secret}</strong>
              </label>
              <input
                id={inputId}
                type="range"
                min={1}
                max={p - 2}
                value={secret}
                onChange={(event) => setSecrets((current) => ({ ...current, [id]: Number(event.target.value) }))}
              />
            </>
          ) : (
            <p className={styles.secretLabel}>
              {format(labels.secret, { name: party.name })}: <strong>{secret}</strong>
            </p>
          )}
        </div>

        <div className={styles.step}>
          <p className={styles.stepLabel}>{format(labels.sends, { name: party.name })}</p>
          <Power base={g} exponent={secret} modulus={p} result={sent} />
        </div>

        <div className={styles.step}>
          <p className={styles.stepLabel}>{format(labels.computes, { name: party.name })}</p>
          <Power base={received} exponent={secret} modulus={p} result={key} />
        </div>
      </section>
    );
  };

  return (
    <div className={styles.exchange}>
      {hydrated ? null : (
        <noscript>
          <p className={styles.noScript}>{labels.noScript}</p>
        </noscript>
      )}
      {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}

      <p className={styles.params}>
        {labels.publicParams}: <strong>p = {p}</strong>, <strong>g = {g}</strong>
      </p>

      <div className={styles.grid}>
        {renderParty({ id: "alice", party: block.alice, secret: a, sent: publicA, received: publicB })}

        <section className={styles.channel} aria-label={labels.channel}>
          <p className={styles.name}>{labels.channel}</p>
          <ul className={styles.wire}>
            <li>p = {p}</li>
            <li>g = {g}</li>
            <li>
              <span aria-hidden="true">→ </span>
              {publicA} <span className={styles.from}>({block.alice.name})</span>
            </li>
            <li>
              <span aria-hidden="true">← </span>
              {publicB} <span className={styles.from}>({block.bob.name})</span>
            </li>
          </ul>
          <p className={styles.eve}>{format(labels.eavesdropper, { name: block.eavesdropper.name })}</p>
        </section>

        {renderParty({ id: "bob", party: block.bob, secret: b, sent: publicB, received: publicA })}
      </div>

      <p className={styles.result} aria-live={hydrated ? "polite" : undefined}>
        {format(labels.match, { alice: block.alice.name, bob: block.bob.name, key })}
      </p>
    </div>
  );
}
