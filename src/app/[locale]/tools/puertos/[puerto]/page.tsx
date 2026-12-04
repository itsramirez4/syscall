import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { mainNumber, numbersOf, portByNumber, portPagePath } from "@/features/tools/red/portPages";
import { ports } from "@/features/tools/red/ports";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { PortPage, portPageMetadata } from "@/features/tools/red/PortPage";

type Props = PageProps<"/[locale]/tools/puertos/[puerto]">;

export const dynamicParams = false;

/**
 * Same list for every locale on purpose: an empty list for a locale makes Next
 * pass the bare { locale } through and drop the whole route from the build.
 * Locales without Syscall Tools end in notFound() (resolveSectionLocale).
 */
export function generateStaticParams() {
  return ports.flatMap((port) => numbersOf(port).map((number) => ({ puerto: String(number) })));
}

async function load(props: Props) {
  const { locale: rawLocale, puerto } = await props.params;
  const locale = resolveSectionLocale(rawLocale, "tools");
  const port = /^\d+$/.test(puerto) ? portByNumber(Number(puerto)) : undefined;
  if (!port) notFound();
  // One page per service: the other numbers of a range go to its main page.
  if (Number(puerto) !== mainNumber(port)) permanentRedirect(portPagePath(locale, port));
  return { locale, port };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, port } = await load(props);
  return portPageMetadata(locale, port);
}

export default async function Page(props: Props) {
  const { locale, port } = await load(props);
  return <PortPage locale={locale} port={port} />;
}
