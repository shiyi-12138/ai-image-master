"use client";

import { motion } from "framer-motion";
import { Mail, BookOpen, Video, MessageCircle } from "lucide-react";

const faqs = [
  { q: "如何使用工具？", a: "选择工具页面，拖拽或点击上传图片，AI 自动处理，完成后下载结果。" },
  { q: "支持什么格式？", a: "支持 PNG、JPG、JPEG、WebP、BMP 等常见图片格式，最大 10MB。" },
  { q: "处理需要多久？", a: "大多数工具 5-15 秒完成，复杂操作（如超分放大）不超过 30 秒。" },
  { q: "图片安全吗？", a: "处理完成后自动删除，不会保存或分享你的图片，不会用于 AI 模型训练。" },
  { q: "可以商用吗？", a: "可以。所有处理结果归你所有，可用于任何商业用途，无需额外授权。" },
  { q: "如何接入 API？", a: "查看 API 文档页面，注册后获取 API Key，即可集成到你的应用中。" },
  { q: "有批量处理吗？", a: "目前支持单张处理，批量处理功能正在开发中，敬请期待。" },
  { q: "遇到问题怎么办？", a: "发送邮件到 202573121@qq.com，我们通常在 24 小时内回复。" },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white text-foreground antialiased">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center py-20 lg:py-28 max-w-[680px] mx-auto">
            <h1 className="text-[48px] sm:text-[56px] lg:text-[64px] leading-[1.05] font-extrabold tracking-[-0.03em] mb-6">
              帮助
              <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                中心
              </span>
            </h1>
            <p className="text-[18px] text-foreground/55">快速上手、常见问题、联系我们</p>
          </motion.div>
        </div>
      </section>

      {/* Quick links */}
      <section className="py-16 border-t border-foreground/[0.06]">
        <div className="max-w-[900px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: BookOpen, title: "使用教程", desc: "图文指引快速上手" },
              { icon: Video, title: "视频教程", desc: "逐步操作演示" },
              { icon: MessageCircle, title: "联系客服", desc: "24 小时内回复" },
            ].map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-foreground/[0.06] hover:border-foreground/[0.1] transition-colors">
                <item.icon className="h-6 w-6 text-primary mb-3" />
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-[13px] text-foreground/40">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-[680px] mx-auto px-6 sm:px-8">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-center mb-10">常见问题</h2>
          <div className="divide-y divide-foreground/[0.06]">
            {faqs.map((faq, i) => (
              <motion.details key={i}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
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

      {/* CTA */}
      <section className="py-20 bg-slate-50 border-t border-foreground/[0.06]">
        <div className="max-w-[680px] mx-auto px-6 text-center">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em] mb-4">还没找到答案？</h2>
          <p className="text-foreground/45 mb-8">直接联系我们，我们会尽快回复</p>
          <a href="mailto:202573121@qq.com"
            className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full text-[15px] font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg hover:shadow-xl transition-all">
            <Mail className="h-4 w-4" />发送邮件
          </a>
        </div>
      </section>
    </div>
  );
}
