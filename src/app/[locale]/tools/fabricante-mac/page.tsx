import type { Metadata } from "next";
import { ToolPage, toolPageMetadata } from "@/features/tools/red/ToolPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/fabricante-mac">): Promise<Metadata> {
  return toolPageMetadata((await params).locale, "mac");
}

export default async function Page({ params }: PageProps<"/[locale]/tools/fabricante-mac">) {
  return <ToolPage localeParam={(await params).locale} section="mac" />;
}
