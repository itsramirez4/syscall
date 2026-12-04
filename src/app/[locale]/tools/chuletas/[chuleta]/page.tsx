import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheatSheetPage, cheatSheetMetadata } from "@/features/tools/red/CheatSheetPage";
import { cheatSheetBySlug, cheatSheets } from "@/features/tools/red/cheatsheets";
import { resolveSectionLocale } from "@/lib/i18n/params";

type Props = PageProps<"/[locale]/tools/chuletas/[chuleta]">;

export const dynamicParams = false;

/** Same list for every locale: see the port pages (an empty list drops the route). */
export function generateStaticParams() {
  return cheatSheets.map((sheet) => ({ chuleta: sheet.slug }));
}

async function load(props: Props) {
  const { locale: rawLocale, chuleta } = await props.params;
  const locale = resolveSectionLocale(rawLocale, "tools");
  const sheet = cheatSheetBySlug(chuleta);
  if (!sheet) notFound();
  return { locale, sheet };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, sheet } = await load(props);
  return cheatSheetMetadata(locale, sheet);
}

export default async function Page(props: Props) {
  const { locale, sheet } = await load(props);
  return <CheatSheetPage locale={locale} sheet={sheet} />;
}
