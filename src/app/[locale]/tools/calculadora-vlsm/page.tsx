import type { Metadata } from "next";
import { ToolPage, toolPageMetadata } from "@/features/tools/red/ToolPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/calculadora-vlsm">): Promise<Metadata> {
  return toolPageMetadata((await params).locale, "vlsm");
}

export default async function Page({ params }: PageProps<"/[locale]/tools/calculadora-vlsm">) {
  return <ToolPage localeParam={(await params).locale} section="vlsm" />;
}
