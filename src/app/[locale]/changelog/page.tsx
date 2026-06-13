"use client";

import { motion } from "framer-motion";

const changelogs = [
  { date: "2026-06", title: "全新官网发布", items: [
    "全新设计的品牌官网和工具展示页",
    "11 款 AI 图像处理工具上线",
    "公开 API 平台开放测试",
    "无需注册即可使用全部功能",
  ]},
  { date: "2026-05", title: "核心功能完善", items: [
    "老照片修复模型优化，处理速度提升 40%",
    "智能抠图支持发丝级精准处理",
    "新增物体消除、黑白上色功能",
    "API 接口开发完成，支持 RESTful 调用",
  ]},
  { date: "2026-04", title: "产品内测", items: [
    "老照片修复、人像增强、超分放大上线内测",
    "积分系统和订阅方案搭建",
    "多语言支持（中/英）",
  ]},
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-white text-foreground antialiased">
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center py-20 lg:py-28 max-w-[680px] mx-auto">
            <h1 className="text-[48px] sm:text-[56px] lg:text-[64px] leading-[1.05] font-extrabold tracking-[-0.03em] mb-6">
              更新
              <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                日志
              </span>
            </h1>
            <p className="text-[18px] text-foreground/55">记录每一个重要的功能更新和产品迭代</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 border-t border-foreground/[0.06]">
        <div className="max-w-[680px] mx-auto px-6 sm:px-8">
          <div className="relative pl-8 border-l-2 border-foreground/[0.06]">
            {changelogs.map((log, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="relative pb-14 last:pb-0">
                <div className="absolute -left-[calc(2rem+5px)] top-1 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-white" />
                <span className="text-[13px] font-semibold text-primary">{log.date}</span>
                <h3 className="text-[22px] font-extrabold tracking-[-0.02em] mt-1 mb-4">{log.title}</h3>
                <ul className="space-y-2">
                  {log.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-[15px] text-foreground/55">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-foreground/15 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
