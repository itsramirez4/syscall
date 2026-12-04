import type { Metadata } from "next";
import { ToolPage, toolPageMetadata } from "@/features/tools/red/ToolPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/calculadora-subredes">): Promise<Metadata> {
  return toolPageMetadata((await params).locale, "subredes");
}

export default async function Page({ params }: PageProps<"/[locale]/tools/calculadora-subredes">) {
  return <ToolPage localeParam={(await params).locale} section="subredes" />;
}
