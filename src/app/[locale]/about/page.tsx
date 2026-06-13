"use client";

import { motion } from "framer-motion";
import { Mail, Heart, Shield, Zap } from "lucide-react";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeIn = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-foreground antialiased">
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/[0.03] to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-violet-500/[0.03] to-transparent rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial="hidden" animate="show" variants={container}
            className="flex flex-col items-center text-center py-24 lg:py-32 max-w-[680px] mx-auto">
            <motion.span variants={fadeIn}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[13px] font-semibold mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />我们的使命
            </motion.span>
            <motion.h1 variants={fadeIn}
              className="text-[56px] sm:text-[64px] lg:text-[72px] leading-[1.05] font-extrabold tracking-[-0.03em] mb-6">
              关于
              <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                图修复
              </span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-[18px] leading-relaxed text-foreground/55 max-w-[520px]">
              致力于用 AI 技术让图像处理变得简单高效。
              我们的目标是为每个人提供专业级的图像处理能力，无需下载软件，打开浏览器就能用。
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="py-20 border-t border-foreground/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
            {[
              { value: "10万+", label: "注册用户" },
              { value: "50万+", label: "图片已处理" },
              { value: "99.9%", label: "服务可用率" },
              { value: "6 款", label: "核心工具" },
              { value: "&lt; 30s", label: "平均处理速度" },
            ].map((stat, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center">
                <p className="text-[40px] sm:text-[48px] font-extrabold tracking-[-0.02em] bg-gradient-to-br from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-[14px] text-foreground/40 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== OUR STORY ========== */}
      <section className="py-24 bg-slate-50 border-t border-foreground/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="max-w-[720px] mx-auto">
            <h2 className="text-[32px] font-extrabold tracking-[-0.02em] text-center mb-12">我们的故事</h2>
            <div className="space-y-6 text-[16px] leading-relaxed text-foreground/55">
              <p>
                图修复诞生于一个简单的想法：为什么修一张老照片需要下载好几个 App、学习复杂的操作？
                我们相信 AI 技术应该让图像处理变得人人可用，而不是专业设计师的专利。
              </p>
              <p>
                从最初的老照片修复开始，我们逐步扩展到人像增强、超分放大、智能抠图、黑白上色等多个领域。
                每一款工具背后都是深度学习的模型优化和工程打磨，只为给你最好的处理效果。
              </p>
              <p>
                我们的团队来自 AI 研究和互联网产品背景，坚信技术应该服务于人。
                未来我们将继续扩展更多 AI 图像处理能力，让创作更简单，让回忆更清晰。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== VALUES ========== */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-[32px] font-extrabold tracking-[-0.02em] mb-3">我们的理念</h2>
            <p className="text-foreground/40">驱动我们前进的核心价值</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Zap, title: "技术驱动", desc: "持续迭代 AI 模型，追求处理效果和速度的极致平衡。每一项技术优化都源自真实用户反馈。", gradient: "from-amber-500 to-orange-600" },
              { icon: Heart, title: "用户至上", desc: "从用户需求出发设计产品，简化操作流程，让每个人都能轻松获得专业效果。", gradient: "from-rose-500 to-pink-600" },
              { icon: Shield, title: "数据安全", desc: "图片处理完成后自动删除，不存储、不分享、不训练。用户隐私是我们最重视的底线。", gradient: "from-blue-500 to-indigo-600" },
            ].map((v, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl border border-foreground/[0.06] hover:border-foreground/[0.1] hover:shadow-lg transition-all duration-200">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${v.gradient} flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform`}>
                  <v.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-[20px] font-bold mb-3">{v.title}</h3>
                <p className="text-[15px] text-foreground/50 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT CTA ========== */}
      <section className="py-24 bg-slate-50 border-t border-foreground/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-800 to-slate-900 p-16 md:p-20 text-center max-w-[680px] mx-auto">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,white/8,transparent_70%)]" />
            <div className="relative space-y-6">
              <h2 className="text-[32px] font-extrabold tracking-[-0.02em] text-white">有任何问题？</h2>
              <p className="text-[16px] text-white/60 leading-relaxed">
                无论是使用问题、功能建议，还是商务合作，欢迎随时联系我们。
              </p>
              <a href="mailto:202573121@qq.com"
                className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full bg-white text-slate-900 text-[15px] font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                <Mail className="h-4 w-4" />联系我们
              </a>
            </div>
          </motion.div>
          <p className="text-center text-[13px] text-foreground/25 mt-8">
            我们会在 24 小时内回复你的邮件
          </p>
        </div>
      </section>
    </div>
  );
}
