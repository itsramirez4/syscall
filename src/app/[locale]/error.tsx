"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StatusPage } from "@/components/layout/StatusPage";
import { Container } from "@/components/ui/Container";
import { buildPath, parsePublicPath } from "@/config/routes";
import { getDictionary } from "@/lib/i18n/dictionaries";
import buttonStyles from "@/components/ui/ButtonLink.module.css";

/** Error boundary for every page. Never shows internal error details. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { locale } = parsePublicPath(usePathname() ?? "/");
  const dict = getDictionary(locale);

  return (
    <Container>
      <StatusPage code="!" title={dict.error.title} text={dict.error.text}>
        <button type="button" className={`${buttonStyles.button} ${buttonStyles.primary}`} onClick={reset}>
          {dict.error.retry}
        </button>
        <Link className={`${buttonStyles.button} ${buttonStyles.secondary}`} href={buildPath(locale, "home")}>
          {dict.error.home}
        </Link>
      </StatusPage>
    </Container>
  );
}
