import type { Metadata } from "next";
import { ToolPage, toolPageMetadata } from "@/features/tools/red/ToolPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/calculadora-ipv6">): Promise<Metadata> {
  return toolPageMetadata((await params).locale, "ipv6");
}

export default async function Page({ params }: PageProps<"/[locale]/tools/calculadora-ipv6">) {
  return <ToolPage localeParam={(await params).locale} section="ipv6" />;
}
