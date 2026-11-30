import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import type { LocalizedTool } from "@/lib/content/catalog";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import styles from "./Home.module.css";

type ToolsShowcaseProps = {
  locale: Locale;
  dict: Dictionary;
  /** Catalog order: available tools come first, so they are the ones featured. */
  tools: readonly LocalizedTool[];
};

const FEATURED = 4;

/** Home section of its own for Syscall Tools: pitch, a few tools and a link to the catalog. */
export function ToolsShowcase({ locale, dict, tools }: ToolsShowcaseProps) {
  if (tools.length === 0) return null;
  const copy = dict.home.tools;
  const available = tools.filter((tool) => tool.availability !== "proximamente").length;

  return (
    <section className={`${styles.section} reveal`} aria-labelledby="home-tools">
      <Container>
        <div className={styles.tools}>
          <div>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 id="home-tools" className={styles.sectionTitle}>
              {copy.title}
            </h2>
            <p className={styles.sectionText}>{copy.text}</p>
            <div className={styles.toolsActions}>
              <ButtonLink href={buildPath(locale, "tools")}>{copy.cta}</ButtonLink>
              <span className={styles.toolsMeta}>
                {available > 0 ? format(copy.count, { n: available, total: tools.length }) : copy.none}
              </span>
            </div>
          </div>

          <ul className={styles.toolsGrid} aria-label={copy.featuredLabel}>
            {tools.slice(0, FEATURED).map((tool) => (
              <li key={tool.id} className={styles.toolTile}>
                <span className={styles.toolGlyph} aria-hidden="true">
                  {tool.glyph}
                </span>
                <span className={styles.toolName}>{tool.localTitle}</span>
                <Badge tone={tool.availability === "disponible" ? "accent" : tool.availability === "beta" ? "warning" : "neutral"}>
                  {dict.tools.availability[tool.availability]}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
