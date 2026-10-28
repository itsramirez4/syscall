import { locale as rootLocale } from "next/root-params";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { defaultLocale, isLocale } from "@/config/locales";
import { navigationFor } from "@/config/navigation";
import { buildPath } from "@/config/routes";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { StatusPage } from "@/components/layout/StatusPage";

export default async function NotFound() {
  const value = await rootLocale();
  const locale = isLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);
  const sections = navigationFor(locale).filter((key) => key !== "home");

  return (
    <Container>
      <title>{`${dict.notFound.metaTitle} · Syscall`}</title>
      <StatusPage code={dict.notFound.code} title={dict.notFound.title} text={dict.notFound.text}>
        <ul>
          {sections.map((key) => (
            <li key={key}>
              <ButtonLink href={buildPath(locale, key)} variant="secondary">
                {dict.nav[key]}
              </ButtonLink>
            </li>
          ))}
        </ul>
        <ButtonLink href={buildPath(locale, "home")}>{dict.notFound.home}</ButtonLink>
      </StatusPage>
    </Container>
  );
}
