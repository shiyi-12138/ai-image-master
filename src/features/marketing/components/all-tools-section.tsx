"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type ToolInfo = {
  slug: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
};

const ALL_TOOLS: ToolInfo[] = [
  { slug: "photo-restore", name: "老照片修复", desc: "修复模糊破损老照片，恢复清晰细节", icon: "📷", color: "from-amber-500 to-orange-600" },
  { slug: "face-enhance", name: "人像增强", desc: "提升人像清晰度，恢复五官细节", icon: "😊", color: "from-rose-500 to-pink-600" },
  { slug: "super-resolution", name: "图片超分", desc: "AI无损放大2-4倍，保持清晰度", icon: "🔍", color: "from-blue-500 to-indigo-600" },
  { slug: "colorize", name: "黑白上色", desc: "为黑白照片赋予自然色彩", icon: "🎨", color: "from-purple-500 to-violet-600" },
  { slug: "remove-background", name: "智能抠图", desc: "一键去除背景，发丝级精准", icon: "✂️", color: "from-cyan-500 to-blue-600" },
  { slug: "object-removal", name: "物体消除", desc: "去除水印、杂物、路人", icon: "🩹", color: "from-emerald-500 to-teal-600" },
];

export function AllToolsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container max-w-screen-xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            AI 图像处理工具箱
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            6 款专业 AI 工具，覆盖图片修复、增强、编辑全场景
          </p>
        </motion.div>

        {/* Tool Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {ALL_TOOLS.map((tool, i) => (
            <motion.div
              key={tool.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <Link
                href={`/tools/${tool.slug}/use`}
                className="group flex flex-col items-center text-center p-5 rounded-2xl border border-border bg-white hover:border-primary/30 hover:shadow-lg transition-all duration-200 block"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-xl mb-3 shadow-sm group-hover:scale-110 transition-transform`}>
                  {tool.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1">{tool.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{tool.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
