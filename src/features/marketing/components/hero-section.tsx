"use client";

import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { FEATURED_TOOLS } from "@/config/tools";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Rich layered background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-right warm glow */}
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-gradient-to-br from-amber-400/[0.06] via-rose-400/[0.04] to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        {/* Bottom-left cool glow */}
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-to-tr from-blue-400/[0.05] via-violet-400/[0.03] to-transparent rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        {/* Subtle grid texture overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center py-24 lg:py-36">
          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-6 mb-12"
          >
            <div className="flex -space-x-2">
              {["😊", "📷", "🎨"].map((e, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white border-2 border-white shadow-sm flex items-center justify-center text-sm">
                  {e}
                </div>
              ))}
            </div>
            <span className="text-[14px] font-medium text-foreground/50">
              10,000+ 用户正在使用
            </span>
            <span className="w-1 h-1 rounded-full bg-green-400" />
            <span className="text-[14px] font-medium text-foreground/50">
              已处理 50万+ 图片
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-[56px] sm:text-[72px] lg:text-[88px] leading-[1.02] font-extrabold tracking-[-0.03em] max-w-[900px]"
          >
            <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              AI 图像处理
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
              专业工具箱
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-[19px] leading-relaxed text-foreground/45 max-w-[600px] mt-8"
          >
            老照片修复 · 人像增强 · 超分放大 · 黑白上色 · 智能抠图 · 物体消除
            <br />
            6 款专业 AI 工具，上传即用，无需注册
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14"
          >
            <Link href="/tools/photo-restore">
              <button className="relative z-10 inline-flex items-center gap-2.5 px-10 h-[60px] rounded-full text-[17px] font-bold bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-2xl shadow-slate-900/15 hover:shadow-slate-900/25 hover:-translate-y-1 transition-all duration-200">
                立即开始使用
                <ArrowRight className="h-5 w-5" />
              </button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating tool chips — scattered in left/right whitespace */}
      {(() => {
        const positions = [
          { top: "18%", side: "left" as const, offset: "6%" },
          { top: "42%", side: "left" as const, offset: "4%" },
          { top: "68%", side: "left" as const, offset: "7%" },
          { top: "22%", side: "right" as const, offset: "5%" },
          { top: "50%", side: "right" as const, offset: "6%" },
          { top: "72%", side: "right" as const, offset: "4%" },
        ];
        return FEATURED_TOOLS.map((tool, i) => {
          const pos = positions[i] ?? positions[0];
          return (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="absolute hidden lg:block pointer-events-auto"
              style={{
                top: pos.top,
                [pos.side]: pos.offset,
              }}
            >
              <motion.div
                initial={{ opacity: 0, x: pos.side === "left" ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/85 backdrop-blur-sm border border-foreground/[0.06] shadow-md shadow-foreground/[0.03] hover:shadow-lg hover:border-foreground/[0.12] transition-all duration-200 cursor-pointer"
              >
                <span className="text-base">{tool.icon}</span>
                <span className="text-[13px] font-semibold text-foreground/60 whitespace-nowrap">
                  {tool.name}
                </span>
              </motion.div>
            </Link>
          );
        });
      })()}

      {/* Bottom gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
