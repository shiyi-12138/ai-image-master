"use client";

import { ArrowRight, Check, Star } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FEATURED_TOOLS, ALL_TOOLS, type Tool } from "@/config/tools";

// ====== 复用：工具区块 ======
function ToolBlock({ tool, index }: { tool: Tool; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <section id={`tool-${tool.slug}`} className="relative py-16 md:py-24 border-t border-foreground/[0.06]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
            <div className={`md:col-span-5 space-y-6 ${isEven ? "" : "md:order-2 md:col-start-8"}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center text-lg shadow-sm`}>{tool.icon}</div>
                <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-foreground/30">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="text-[40px] leading-[1.1] font-extrabold tracking-[-0.02em]">{tool.name}</h2>
              <p className="text-[20px] font-semibold text-foreground/50">{tool.tagline}</p>
              <p className="text-[16px] leading-relaxed text-foreground/55 max-w-[440px]">{tool.desc}</p>
              <ul className="space-y-3">
                {tool.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-[15px] text-foreground/70">
                    <Check className={`h-4 w-4 text-${tool.accent}-500 shrink-0`} />{f}
                  </li>
                ))}
              </ul>
              <Link href={`/tools/${tool.slug}/use`}>
                <button className={`inline-flex items-center gap-2 px-7 h-[48px] rounded-full text-[15px] font-semibold bg-gradient-to-r ${tool.gradient} text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200`}>
                  体验{tool.name}<ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
            <div className={`md:col-span-7 ${isEven ? "" : "md:order-1 md:col-start-1"}`}>
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-foreground/[0.05] border border-foreground/[0.05] bg-white">
                <div className="grid grid-cols-2 divide-x divide-foreground/[0.05]">
                  <div className="aspect-[4/3] bg-foreground/[0.02] relative flex items-center justify-center">
                    <span className="absolute top-4 left-4 bg-foreground/[0.08] text-foreground/60 text-[12px] font-semibold px-2.5 py-1 rounded-md">原图</span>
                    <div className="text-center"><div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${tool.gradient} opacity-20 flex items-center justify-center text-2xl mb-3`}>{tool.icon}</div><p className="text-foreground/20 text-[14px] font-medium">上传原图</p></div>
                  </div>
                  <div className="aspect-[4/3] bg-foreground/[0.01] relative flex items-center justify-center">
                    <span className="absolute top-4 left-4 bg-green-500 text-white text-[12px] font-semibold px-2.5 py-1 rounded-md">处理后</span>
                    <div className="text-center"><div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center text-2xl mb-3 shadow-lg`}>✨</div><p className="text-foreground/25 text-[14px] font-medium">AI 处理效果</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ====== 使用场景 ======
const SCENARIOS = [
  { icon: "👴", title: "老照片修复", desc: "修复模糊破损的家庭老照片，让珍贵回忆重现光彩" },
  { icon: "🛍️", title: "电商产品图", desc: "快速抠图换背景，生成专业商品图，提升转化率" },
  { icon: "📱", title: "社交媒体", desc: "增强自拍和合影，动漫化头像，打造独特社交形象" },
  { icon: "📄", title: "证件照制作", desc: "足不出户制作各类规格证件照，自动裁剪换背景" },
  { icon: "🎨", title: "设计创作", desc: "文生图、图生图，激发创意灵感，快速出图" },
  { icon: "🏢", title: "企业办公", desc: "去水印、超分放大文档图片，提升办公效率" },
];

// ====== FAQ ======
const FAQS = [
  { q: "是否需要注册才能使用？", a: "不需要。所有工具打开即用，无需注册或登录。" },
  { q: "处理图片需要多长时间？", a: "大多数工具 5-15 秒完成，复杂操作不超过 30 秒。" },
  { q: "支持哪些图片格式？", a: "支持 PNG、JPG、JPEG、WebP 等常见格式，最大 10MB。" },
  { q: "处理后的图片安全吗？", a: "图片处理完成后自动删除，不会保存或分享你的图片。" },
  { q: "可以商用吗？", a: "可以。所有处理结果归你所有，可用于任何商业用途。" },
  { q: "有 API 接口吗？", a: "企业版支持 API 接入，可集成到你的业务系统中。" },
];

// ====== 主页面 ======
export function ToolPageClient() {
  const categories = [
    { key: "restore" as const, label: "修复", icon: "🔧" },
    { key: "enhance" as const, label: "增强", icon: "✨" },
    { key: "edit" as const, label: "编辑", icon: "✂️" },
    { key: "generate" as const, label: "生成", icon: "🎨" },
  ];

  return (
    <div className="min-h-screen bg-white text-foreground antialiased">
      {/* ==================== HERO ==================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[900px] h-[900px] bg-gradient-to-br from-blue-500/[0.03] to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-violet-500/[0.03] to-transparent rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center py-24 lg:py-32 max-w-[720px] mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[13px] font-semibold mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />{FEATURED_TOOLS.length} 款核心 AI 工具
            </span>
            <h1 className="text-[56px] sm:text-[64px] lg:text-[72px] leading-[1.05] font-extrabold tracking-[-0.03em] mb-6">
              在线 AI 图像<span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">处理工具箱</span>
            </h1>
            <p className="text-[18px] leading-relaxed text-foreground/55 max-w-[520px] mb-6">
              老照片修复 · 人像增强 · 超分放大 · 黑白上色 · 智能抠图 · 物体消除
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {categories.map((cat) => (
                <a key={cat.key} href={`#cat-${cat.key}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-foreground/[0.04] border border-foreground/[0.06] text-[13px] font-medium text-foreground/50 hover:text-foreground/70 hover:border-foreground/[0.1] transition-colors">
                  {cat.icon} {cat.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <Link href="/tools/photo-restore/use">
                <button className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full text-[15px] font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-200">
                  立即使用<ArrowRight className="h-4 w-4" />
                </button>
              </Link>
              <Link href="/pricing">
                <button className="inline-flex items-center px-6 h-[52px] rounded-full text-[15px] font-medium text-foreground/50 border-2 border-foreground/8 hover:border-foreground/15 hover:text-foreground/70 transition-colors">查看定价</button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== 核心工具区块 ==================== */}
      {categories.map((cat) => {
        const tools = FEATURED_TOOLS.filter((t) => t.category === cat.key);
        if (tools.length === 0) return null;
        return (
          <div key={cat.key} id={`cat-${cat.key}`}>
            <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-xl">{cat.icon}</span>
                <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-foreground/80">{cat.label}类工具</h2>
                <span className="text-[14px] text-foreground/30">{tools.length} 款</span>
              </div>
            </div>
            {tools.map((tool, i) => (<ToolBlock key={tool.slug} tool={tool} index={i} />))}
          </div>
        );
      })}

      {/* ==================== 全部工具速览 ==================== */}
      <section className="py-20 bg-slate-50 border-t border-foreground/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-[32px] font-extrabold tracking-[-0.02em] mb-3">全部 {ALL_TOOLS.length} 款工具</h2>
            <p className="text-foreground/40">覆盖图像修复、增强、编辑、生成全场景</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {ALL_TOOLS.map((tool, i) => (
              <motion.div key={tool.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.04 }} whileHover={{ y: -3 }}>
                <Link href={`/tools/${tool.slug}`}
                  className="flex flex-col items-center text-center gap-2 p-4 rounded-xl bg-white border border-foreground/[0.05] hover:border-foreground/[0.1] hover:shadow-md transition-all duration-150 block">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center text-lg`}>{tool.icon}</div>
                  <span className="text-[13px] font-semibold text-foreground/80">{tool.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 使用场景 ==================== */}
      <section className="py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-[32px] font-extrabold tracking-[-0.02em] mb-3">适用场景</h2>
            <p className="text-foreground/40">满足各种图片处理需求</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {SCENARIOS.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-start gap-4 p-5 rounded-xl border border-foreground/[0.05] hover:border-foreground/[0.08] transition-colors">
                <span className="text-2xl shrink-0">{s.icon}</span>
                <div>
                  <h3 className="font-semibold text-[15px] mb-1">{s.title}</h3>
                  <p className="text-[13px] text-foreground/45 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQ ==================== */}
      <section className="py-20 bg-slate-50 border-t border-foreground/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-[32px] font-extrabold tracking-[-0.02em] mb-3">常见问题</h2>
          </motion.div>
          <div className="max-w-2xl mx-auto divide-y divide-foreground/[0.06]">
            {FAQS.map((faq, i) => (
              <motion.details key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="group py-5 cursor-pointer">
                <summary className="flex items-center justify-between text-[15px] font-semibold text-foreground/80 list-none">
                  {faq.q}
                  <span className="text-foreground/25 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-[14px] text-foreground/50 leading-relaxed">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM CTA ==================== */}
      <section className="py-24 bg-white border-t border-foreground/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-800 to-slate-900 p-16 md:p-20 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,white/8,transparent_70%)]" />
            <div className="relative max-w-[480px] mx-auto space-y-6">
              <h2 className="text-[36px] font-extrabold tracking-[-0.02em] text-white">准备好开始了吗？</h2>
              <p className="text-[16px] text-white/60 leading-relaxed">选择你需要的工具，上传图片，AI 自动处理。无需注册，打开即用。</p>
              <Link href="/tools/photo-restore/use">
                <button className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full bg-white text-slate-900 text-[15px] font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                  立即开始<ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          </motion.div>
          <p className="text-center text-[13px] text-foreground/25 mt-8">图片处理完成后自动删除，保护你的隐私安全</p>
        </div>
      </section>
    </div>
  );
}
