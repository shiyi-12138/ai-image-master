export const siteConfig = {
  name: "图修复",
  description: "老照片修复、人像增强、超分放大、黑白上色、智能抠图 — 6款专业AI图片处理工具，上传即用。",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  author: {
    name: "图修复",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "202573121@qq.com",
  },
  links: {
    twitter: "https://twitter.com/",
    github: "https://github.com/",
    discord: "https://discord.gg/",
  },
  keywords: ["图修复","老照片修复","人像增强","图片超分","黑白上色","智能抠图"],
} as const;
export type SiteConfig = typeof siteConfig;
