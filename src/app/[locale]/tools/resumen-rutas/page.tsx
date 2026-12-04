import type { Metadata } from "next";
import { ToolPage, toolPageMetadata } from "@/features/tools/red/ToolPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/resumen-rutas">): Promise<Metadata> {
  return toolPageMetadata((await params).locale, "resumen");
}

export default async function Page({ params }: PageProps<"/[locale]/tools/resumen-rutas">) {
  return <ToolPage localeParam={(await params).locale} section="resumen" />;
}
