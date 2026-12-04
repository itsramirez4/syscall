import type { Metadata } from "next";
import { ToolPage, toolPageMetadata } from "@/features/tools/red/ToolPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/conversor-binario">): Promise<Metadata> {
  return toolPageMetadata((await params).locale, "conversores");
}

export default async function Page({ params }: PageProps<"/[locale]/tools/conversor-binario">) {
  return <ToolPage localeParam={(await params).locale} section="conversores" />;
}
