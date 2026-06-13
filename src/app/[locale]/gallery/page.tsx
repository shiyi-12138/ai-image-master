"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const demos = [
  { title: "老照片修复", desc: "模糊变清晰", color: "from-amber-500 to-orange-600", icon: "📷" },
  { title: "人像增强", desc: "低光自拍修复", color: "from-rose-500 to-pink-600", icon: "😊" },
  { title: "图片超分", desc: "2-4倍无损放大", color: "from-blue-500 to-indigo-600", icon: "🔍" },
  { title: "黑白上色", desc: "历史瞬间重现色彩", color: "from-purple-500 to-violet-600", icon: "🎨" },
  { title: "智能抠图", desc: "发丝级精准", color: "from-cyan-500 to-blue-600", icon: "✂️" },
  { title: "物体消除", desc: "自然无痕", color: "from-emerald-500 to-teal-600", icon: "🩹" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white text-foreground antialiased">
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-to-br from-blue-500/[0.03] to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center py-20 lg:py-28 max-w-[680px] mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[13px] font-semibold mb-8">
              效果展示
            </span>
            <h1 className="text-[48px] sm:text-[56px] lg:text-[64px] leading-[1.05] font-extrabold tracking-[-0.03em] mb-6">
              灵感
              <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                画廊
              </span>
            </h1>
            <p className="text-[18px] text-foreground/55 max-w-[520px]">
              看看图修复在各个场景下的处理效果。上传你的图片，马上看到效果。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 border-t border-foreground/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {demos.map((demo, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group rounded-3xl overflow-hidden border border-foreground/[0.06] bg-white shadow-sm hover:shadow-lg transition-all">
                <div className={`aspect-video bg-gradient-to-br ${demo.color} opacity-10 flex items-center justify-center text-6xl group-hover:opacity-20 transition-opacity`}>
                  {demo.icon}
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-[15px]">{demo.title}</h3>
                    <p className="text-[13px] text-foreground/40">{demo.desc}</p>
                  </div>
                  <Link href="/tools/photo-restore/use">
                    <div className="w-8 h-8 rounded-full bg-foreground/[0.05] flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <ArrowRight className="h-3.5 w-3.5 text-foreground/30 group-hover:text-primary" />
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 text-center border-t border-foreground/[0.06]">
        <h2 className="text-[28px] font-extrabold tracking-[-0.02em] mb-4">上传你的图片，立即看效果</h2>
        <p className="text-foreground/45 mb-8">无需注册，打开即用</p>
        <Link href="/tools/photo-restore/use">
          <button className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full text-[15px] font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg hover:shadow-xl transition-all">
            立即使用<ArrowRight className="h-4 w-4" />
          </button>
        </Link>
      </section>
    </div>
  );
}
