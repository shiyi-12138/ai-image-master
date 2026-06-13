import type { Metadata } from "next";
import { SiteJsonLd, SoftwareAppJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config";
import {
  CTASection,
  DemoSection,
  FAQSection,
  FeatureGrid,
  HeroSection,
  HowItWorks,
  PricingSection,
  Testimonials,
  UseCasesSection,
} from "@/features/marketing/components";
import { FadeInSection } from "@/components/fade-in-section";

/**
 * 生成首页 Metadata
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isZh = locale === "zh";

  const title = isZh
    ? "图修复 — AI 老照片修复·增强·超分"
    : "TuFix — AI Photo Restoration & Enhancement";
  const description = isZh
    ? "图修复 — 老照片修复、人像增强、超分放大、黑白上色、智能抠图，6款专业AI工具，上传即用。"
    : "TuFix — Old photo restoration, face enhancement, super resolution, colorization, background removal.";

  return {
    title,
    description,
    keywords: [
      "老照片修复", "人像增强", "图片超分", "黑白上色",
      "智能抠图", "物体消除", "AI图片处理", "照片修复工具",
      ...(isZh ? [] : ["photo restoration", "image enhancement", "AI photo tools"]),
    ],
    openGraph: {
      title,
      description,
      type: "website",
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      images: [
        {
          url: `${siteConfig.url}${siteConfig.ogImage}`,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteConfig.url}${siteConfig.ogImage}`],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      {/* JSON-LD Structured Data */}
      <SiteJsonLd locale={locale as "en" | "zh"} />
      <SoftwareAppJsonLd locale={locale as "en" | "zh"} />

      {/* Page Sections */}
      <HeroSection />
      <DemoSection />
      <FadeInSection><FeatureGrid /></FadeInSection>
      <FadeInSection><HowItWorks /></FadeInSection>
      <FadeInSection><UseCasesSection /></FadeInSection>
      <FadeInSection><Testimonials /></FadeInSection>
      <FadeInSection><PricingSection /></FadeInSection>
      <FadeInSection><FAQSection /></FadeInSection>
      <FadeInSection><CTASection /></FadeInSection>
    </>
  );
}
