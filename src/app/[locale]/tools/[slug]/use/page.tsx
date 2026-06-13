import type { Metadata } from "next";
import { siteConfig } from "@/config";
import { getTool } from "@/config/tools";
import { ToolUseClient } from "./tool-use-client";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: "工具未找到" };
  return {
    title: `${tool.name} — 在线${tool.name}`,
    description: tool.desc,
    openGraph: { title: tool.name, description: tool.desc, url: `${siteConfig.url}/${locale}/tools/${slug}/use` },
  };
}

export default async function ToolUsePage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return <div className="text-center py-32">工具未找到</div>;
  return <ToolUseClient tool={tool} toolId={slug} />;
}
