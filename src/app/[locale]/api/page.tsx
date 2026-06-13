"use client";

import { use } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Package,
  ShieldCheck,
  Sparkles,
  Webhook,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const features = [
  {
    icon: Code2,
    title: "RESTful API",
    description:
      "标准化 REST 接口设计，支持 JSON 请求/响应，完整的 API 参考文档和交互式调试工具，5 分钟即可完成接入。",
  },
  {
    icon: Package,
    title: "多语言 SDK",
    description:
      "提供 Python、JavaScript、Java、Go 等主流语言的 SDK，封装认证、重试、错误处理，一行代码调用 AI 能力。",
  },
  {
    icon: Webhook,
    title: "异步回调",
    description:
      "长耗时任务支持异步处理，通过 Webhook 回调通知结果，无需轮询，降低服务端开销，提升响应速度。",
  },
  {
    icon: ShieldCheck,
    title: "99.9% SLA",
    description:
      "多区域部署，自动故障转移，实时监控告警。企业级服务等级协议，保障你的业务稳定运行。",
  },
];

const plans = [
  {
    name: "免费版",
    desc: "适合个人开发者和原型验证",
    quota: "100 次/天",
    price: "免费",
    features: [
      "全部 API 接口",
      "100 次/天调用额度",
      "Community 支持",
      "API 参考文档",
      "1 个 API Key",
    ],
    cta: "免费接入",
    highlight: false,
  },
  {
    name: "专业版",
    desc: "适合独立开发者和初创团队",
    quota: "1000 次/天",
    price: "¥99",
    period: "/月",
    features: [
      "全部 API 接口",
      "1000 次/天调用额度",
      "优先邮件支持",
      "SDK & 示例代码",
      "5 个 API Key",
      "异步回调支持",
    ],
    cta: "开始订阅",
    highlight: true,
  },
  {
    name: "企业版",
    desc: "适合规模化业务和定制需求",
    quota: "无限制",
    price: "定制报价",
    features: [
      "全部 API 接口",
      "无限调用额度",
      "7×24 专属支持",
      "私有化部署可选",
      "无限 API Key",
      "自定义 SLA",
      "专属客户经理",
    ],
    cta: "联系我们",
    highlight: false,
  },
];

const curlExample = `curl -X POST https://api.tufix.ai/v1/image/enhance \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "image=@photo.jpg" \\
  -F "scale=2" \\
  -F "format=webp"`;

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                            */
/* -------------------------------------------------------------------------- */

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative max-w-3xl mx-auto">
      {/* Glow */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500/15 via-violet-500/10 to-blue-500/15 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-zinc-950 shadow-2xl shadow-zinc-950/20">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-amber-500/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-3 text-[11px] font-medium tracking-wide text-white/30 uppercase">
            Terminal
          </span>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="ml-auto flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white/30 transition-colors hover:bg-white/[0.06] hover:text-white/60"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code */}
        <div className="overflow-x-auto px-5 py-5">
          <pre className="text-[13px] leading-relaxed font-mono text-zinc-100">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/[0.06] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-widest text-primary">
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Page Component                                                       */
/* -------------------------------------------------------------------------- */

export default function ApiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const isZh = locale === "zh";

  return (
    <div className="bg-background">
      {/* ================================================================= */}
      {/*  Hero                                                              */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-[800px] w-[800px] -translate-y-1/2 translate-x-1/3 rounded-full bg-gradient-to-br from-blue-500/[0.06] via-violet-500/[0.04] to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[600px] w-[600px] translate-y-1/3 -translate-x-1/4 rounded-full bg-gradient-to-tr from-blue-400/[0.04] via-cyan-400/[0.03] to-transparent blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_70%)]" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col items-center py-24 text-center lg:py-32">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/[0.12] bg-primary/[0.04] px-4 py-1.5 text-[13px] font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Developer Preview
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[48px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[64px] lg:text-[76px]"
            >
              <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                API 开发者
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                平台
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-foreground/45"
            >
              将 AI 图像处理能力集成到你的应用中 —
              简单、快速、可靠的 REST API，
              让你的产品拥有和老照片修复、图像增强、智能抠图等专业级 AI 能力。
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex items-center gap-4"
            >
              <Link href="/sign-up">
                <span className="inline-flex h-[52px] items-center gap-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-800 px-8 text-[15px] font-semibold text-white shadow-xl shadow-slate-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-slate-900/15">
                  开始接入
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <a
                href="#pricing"
                className="inline-flex h-[52px] items-center rounded-full border border-foreground/[0.08] bg-white px-8 text-[15px] font-semibold text-foreground/70 transition-all duration-200 hover:border-foreground/[0.15] hover:text-foreground"
              >
                查看定价
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ================================================================= */}
      {/*  Feature Cards                                                      */}
      {/* ================================================================= */}
      <section id="features" className="relative py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-16 text-center"
            >
              <SectionLabel>核心能力</SectionLabel>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">
                为开发者而生
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                从接入到上线，每一步都经过精心设计
              </p>
            </motion.div>

            {/* Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.08,
                      ease: "easeOut",
                    }}
                    className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-foreground/[0.03]"
                  >
                    {/* Icon */}
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/[0.07] text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Content */}
                    <h3 className="mb-2 text-[16px] font-semibold tracking-tight text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>

                    {/* Subtle top accent line on hover */}
                    <div className="absolute left-6 right-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/*  Code Example                                                       */}
      {/* ================================================================= */}
      <section className="relative py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-12 text-center"
            >
              <SectionLabel>快速开始</SectionLabel>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">
                一行命令，即刻体验
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                无需 SDK，直接用 curl 调用。复制下面的命令，替换 API Key 即可运行。
              </p>
            </motion.div>

            {/* Code block */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <CodeBlock code={curlExample} />
            </motion.div>

            {/* Response hint */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
              className="mt-8 text-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-foreground/[0.06] bg-foreground/[0.02] px-4 py-2 text-[13px] text-muted-foreground">
                <code className="rounded bg-foreground/[0.04] px-1.5 py-0.5 font-mono text-[12px] text-emerald-600">
                  200 OK
                </code>
                返回增强后图像的 URL，支持 webp / png / jpg 格式
              </span>
            </motion.div>

            {/* API docs link */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
              className="mt-6 text-center"
            >
              <a
                href="/docs"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary transition-colors hover:text-primary/80"
              >
                查看完整 API 文档
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/*  Pricing                                                             */}
      {/* ================================================================= */}
      <section id="pricing" className="relative py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-16 text-center"
            >
              <SectionLabel>定价</SectionLabel>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">
                简单透明的定价
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                从小项目到大规模业务，选择适合你的方案
              </p>
            </motion.div>

            {/* Pricing cards */}
            <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
              {plans.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                  className={`group relative overflow-hidden rounded-3xl border bg-card p-8 transition-shadow duration-300 hover:shadow-xl hover:shadow-foreground/[0.04] ${
                    plan.highlight
                      ? "border-primary/30 shadow-lg shadow-primary/[0.04] ring-1 ring-primary/20 lg:scale-[1.03]"
                      : "border-border"
                  }`}
                >
                  {/* Highlight badge */}
                  {plan.highlight && (
                    <div className="absolute right-0 top-0 rounded-bl-2xl bg-gradient-to-r from-primary to-primary/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      最受欢迎
                    </div>
                  )}

                  {/* Plan header */}
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-muted-foreground">
                    {plan.desc}
                  </p>

                  {/* Quota */}
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-[36px] font-extrabold tracking-tight text-foreground">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-[15px] text-muted-foreground">
                        {plan.period}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[14px] font-medium text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-primary/60" />
                    {plan.quota}
                  </div>

                  {/* Divider */}
                  <div className="my-6 h-px bg-border" />

                  {/* Feature list */}
                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span className="text-[14px] leading-relaxed text-foreground/75">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA button */}
                  <button
                    className={`mt-8 flex h-[48px] w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-all duration-200 ${
                      plan.highlight
                        ? "bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
                        : "border border-foreground/[0.08] bg-transparent text-foreground/80 hover:border-foreground/[0.15] hover:bg-foreground/[0.02]"
                    }`}
                  >
                    {plan.cta}
                    {plan.highlight && <ArrowRight className="h-4 w-4" />}
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Enterprise note */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
              className="mt-8 text-center text-[14px] text-muted-foreground"
            >
              所有方案均包含 HTTPS 加密传输、API Key 鉴权和用量统计面板。
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> </span>
              企业版支持私有化部署，
              <a href="mailto:sales@tufix.ai" className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80">
                联系销售团队
              </a>
              获取定制方案。
            </motion.p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/*  CTA                                                                */}
      {/* ================================================================= */}
      <section className="py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-10 text-center md:p-16"
            >
              {/* Background glow */}
              <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                {/* Badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-1.5 text-[13px] font-medium text-white/60">
                  <Sparkles className="h-3.5 w-3.5" />
                  立即开始
                </div>

                <h2 className="text-balance text-[28px] font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                  准备好将 AI 图像处理
                  <br />
                  集成到你的产品中了？
                </h2>

                <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/50">
                  注册即享免费额度，无需信用卡。5 分钟完成接入，今天就能上线。
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link href="/sign-up">
                    <span className="inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-8 text-[15px] font-semibold text-slate-900 shadow-lg shadow-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/15">
                      开始接入
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                  <a
                    href="/docs"
                    className="inline-flex h-[52px] items-center rounded-full border border-white/[0.12] px-8 text-[15px] font-semibold text-white/80 transition-all duration-200 hover:border-white/[0.25] hover:bg-white/[0.04] hover:text-white"
                  >
                    阅读文档
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/*  Footer spacer                                                      */}
      {/* ================================================================= */}
      <div className="h-16" />
    </div>
  );
}
