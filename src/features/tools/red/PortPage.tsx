import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { buildMetadata } from "@/lib/metadata/build";
import styles from "./NetworkToolkit.module.css";
import { TrackView } from "./usage";
import { portDescriptions } from "./portDescriptions";
import { EXAMPLE_HOST, checkCommands, mainNumber, numbersOf, portLabelParts, portPagePath, relatedPorts, type Command } from "./portPages";
import { portRange, type Port } from "./ports";

type PortCopy = Dictionary["tools"]["red"]["portPage"];

/** "Puerto 3389", "Puertos 20 y 21", "Puertos 137–139". */
export function portLabel(copy: PortCopy, port: Port): string {
  const { kind, a, b } = portLabelParts(port);
  return format(copy[kind], { a, b });
}

/** "20 y 21", "137, 138 y 139". */
function numberList(copy: PortCopy, port: Port): string {
  const numbers = numbersOf(port).map(String);
  return `${numbers.slice(0, -1).join(", ")} ${copy.and} ${numbers.at(-1)}`;
}

export function portPageMetadata(locale: Locale, port: Port): Metadata {
  const copy = getDictionary(locale).tools.red.portPage;
  const label = portLabel(copy, port);
  return buildMetadata({
    locale,
    title: format(copy.metaTitle, { label, name: port.name }),
    absoluteTitle: true,
    description: format(copy.metaDescription, { label: label.toLowerCase(), name: port.name, transport: port.transport }),
    alternates: { [locale]: portPagePath(locale, port) },
    ogImageKey: `port-${mainNumber(port)}`,
  });
}

function Commands({ commands, copy }: { commands: Command[]; copy: PortCopy }) {
  return (
    <dl className={styles.commands}>
      {commands.map((item) => (
        <div key={item.command}>
          <dt>
            {copy.tools[item.tool]} · {item.transport}
          </dt>
          <dd>
            <code className={styles.command}>{item.command}</code>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The page of one port: what it is, facts, risk, how to check it and related ports. */
export function PortPage({ locale, port }: { locale: Locale; port: Port }) {
  const dict = getDictionary(locale);
  const red = dict.tools.red;
  const copy = red.portPage;
  const label = portLabel(copy, port);
  const range = portRange(port.port);
  const commands = checkCommands(port);
  const related = relatedPorts(port);

  return (
    <>
      <PageHero
        eyebrow={red.pageEyebrow}
        title={`${label}: ${port.name}`}
        lead={portDescriptions[port.id]}
        breadcrumbs={{
          label: dict.common.breadcrumb,
          items: [
            { label: dict.nav.home, href: buildPath(locale, "home") },
            { label: dict.nav.tools, href: buildPath(locale, "tools") },
            { label: copy.breadcrumb, href: buildPath(locale, "tools", "puertos") },
            { label },
          ],
        }}
      />
      <Container>
        <div className={styles.page}>
          <TrackView item="ficha" />
          <section className={styles.section} aria-labelledby="facts-title">
            <h2 id="facts-title" className={styles.sectionTitle}>
              {copy.factsTitle}
            </h2>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>{copy.facts.transport}</dt>
                <dd>{port.transport}</dd>
              </div>
              <div className={styles.fact}>
                <dt>{copy.facts.range}</dt>
                <dd>{range ? red.ports.ranges[range] : "—"}</dd>
              </div>
              <div className={styles.fact}>
                <dt>{copy.facts.assignment}</dt>
                <dd>{port.default ? copy.assignment.default : copy.assignment.iana}</dd>
              </div>
              <div className={styles.fact}>
                <dt>{copy.facts.category}</dt>
                <dd>{port.tags.map((tag) => red.ports.tags[tag]).join(" · ")}</dd>
              </div>
            </dl>
          </section>

          <section className={styles.prose} aria-labelledby="risk-title">
            <h2 id="risk-title" className={styles.sectionTitle}>
              {copy.riskTitle}
            </h2>
            <p className={port.risky ? styles.riskWarn : undefined}>{port.risky ? copy.risky : copy.safe}</p>
          </section>

          <section className={styles.prose} aria-labelledby="check-title">
            <h2 id="check-title" className={styles.sectionTitle}>
              {copy.checkTitle}
            </h2>
            {port.to !== undefined ? <p>{format(copy.rangeNote, { list: numberList(copy, port), n: mainNumber(port) })}</p> : null}
            <h3 className={styles.faqQuestion}>{copy.localTitle}</h3>
            <Commands commands={commands.local} copy={copy} />
            <p>{copy.localNote}</p>
            <h3 className={styles.faqQuestion}>{copy.remoteTitle}</h3>
            <Commands commands={commands.remote} copy={copy} />
            <p>{format(copy.remoteNote, { host: EXAMPLE_HOST })}</p>
            {port.transport !== "TCP" ? <p>{copy.udpNote}</p> : null}
          </section>

          <nav className={styles.more} aria-labelledby="related-title">
            <h2 id="related-title" className={styles.sectionTitle}>
              {copy.relatedTitle}
            </h2>
            <ul>
              {related.map((other) => (
                <li key={other.id}>
                  <Link href={portPagePath(locale, other)}>
                    {mainNumber(other)} · {other.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={buildPath(locale, "tools", "puertos")}>{copy.allPorts}</Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </>
  );
}
