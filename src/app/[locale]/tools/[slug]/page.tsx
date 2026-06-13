import type { Metadata } from "next";
import { siteConfig } from "@/config";
import { getTool, ALL_TOOLS } from "@/config/tools";
import { ToolPageClient } from "./tool-page-client";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: "工具未找到" };
  return {
    title: `在线${tool.name} — ${siteConfig.name}`,
    description: tool.desc,
    keywords: [tool.name, ...tool.features, "AI图像处理"],
    openGraph: { title: `在线${tool.name}`, description: tool.desc, url: `${siteConfig.url}/${locale}/tools/${slug}` },
  };
}

export function generateStaticParams() {
  return ALL_TOOLS.map((t) => ({ slug: t.slug }));
}

export default function ToolPage() {
  return <ToolPageClient />;
}
