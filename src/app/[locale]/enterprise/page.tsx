"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Server, Shield, Headphones, Zap } from "lucide-react";
import Link from "next/link";

const features = [
  { icon: Server, title: "专属服务器", desc: "独立部署，独享算力资源，不受公共流量影响" },
  { icon: Shield, title: "数据安全", desc: "私有化部署可选，数据不出企业防火墙，满足合规要求" },
  { icon: Headphones, title: "7×24 技术支持", desc: "专属技术团队，电话/邮件/企业微信多渠道支持" },
  { icon: Zap, title: "定制开发", desc: "根据业务需求定制功能，API 对接，SDK 集成" },
];

const plans = [
  {
    name: "专业版", price: "¥999", period: "/月",
    features: ["API 接入", "10,000 次/月", "标准处理速度", "邮件支持", "SLA 99.5%"],
    cta: "联系销售", highlight: false,
  },
  {
    name: "企业版", price: "定制报价", period: "",
    features: ["私有化部署", "无限调用次数", "优先处理队列", "7×24 专属支持", "定制功能开发", "SLA 99.9%"],
    cta: "联系销售", highlight: true,
  },
];

export default function EnterprisePage() {
  return (
    <div className="min-h-screen bg-white text-foreground antialiased">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center py-20 lg:py-28 max-w-[680px] mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[13px] font-semibold mb-8">
              企业方案
            </span>
            <h1 className="text-[48px] sm:text-[56px] lg:text-[64px] leading-[1.05] font-extrabold tracking-[-0.03em] mb-6">
              为团队打造的
              <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                AI 图像处理方案
              </span>
            </h1>
            <p className="text-[18px] text-foreground/55 max-w-[520px]">
              专属算力、数据安全保障、定制化功能。适合需要大规模图像处理的企业和团队。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-foreground/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-foreground/[0.06] hover:border-foreground/[0.1] transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-[18px] mb-2">{f.title}</h3>
                <p className="text-[14px] text-foreground/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 bg-slate-50 border-t border-foreground/[0.06]">
        <div className="max-w-[800px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className={`relative rounded-3xl border p-8 ${plan.highlight ? "border-primary/30 bg-white shadow-xl shadow-primary/5" : "border-foreground/[0.06] bg-white"}`}>
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[12px] font-semibold px-4 py-1 rounded-full">推荐</span>
                )}
                <h3 className="text-[22px] font-extrabold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-[40px] font-extrabold tracking-[-0.02em]">{plan.price}</span>
                  <span className="text-foreground/35 text-[14px]">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-[14px] text-foreground/60">
                      <Check className="h-3.5 w-3.5 text-green-500 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <button className="w-full h-[48px] rounded-full text-[15px] font-semibold bg-foreground text-white hover:bg-foreground/90 transition-colors">
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center border-t border-foreground/[0.06]">
        <h2 className="text-[28px] font-extrabold tracking-[-0.02em] mb-4">准备好升级了吗？</h2>
        <p className="text-foreground/45 mb-8">联系我们获取定制化方案和报价</p>
        <a href="mailto:202573121@qq.com"
          className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full text-[15px] font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg hover:shadow-xl transition-all">
          联系销售<ArrowRight className="h-4 w-4" />
        </a>
      </section>
    </div>
  );
}
