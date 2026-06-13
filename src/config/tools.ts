export type Tool = {
  slug: string;
  name: string;
  tagline: string;
  desc: string;
  features: string[];
  icon: string;
  gradient: string;
  accent: string;
  category: "restore" | "enhance" | "edit" | "generate";
  featured: boolean;
};

export const ALL_TOOLS: Tool[] = [
  // ===== 核心工具（功能页展示） =====
  {
    slug: "photo-restore", name: "老照片修复",
    tagline: "让珍贵回忆重现光彩",
    desc: "AI修复模糊、破损的老照片，恢复清晰面部细节与自然色彩。基于深度学习模型，一键还原岁月痕迹。",
    features: ["模糊变清晰", "破损修复", "色彩还原", "面部细节恢复"],
    icon: "📷", gradient: "from-amber-500 to-orange-600", accent: "amber", category: "restore", featured: true,
  },
  {
    slug: "face-enhance", name: "人像增强",
    tagline: "每一张人像都生动自然",
    desc: "AI增强人像照片清晰度，恢复五官细节，提升整体画质。适用于低光自拍、合影、监控截图。",
    features: ["五官清晰化", "皮肤纹理恢复", "低光增强", "噪点去除"],
    icon: "😊", gradient: "from-rose-500 to-pink-600", accent: "rose", category: "enhance", featured: true,
  },
  {
    slug: "super-resolution", name: "图片超分放大",
    tagline: "无损放大，细节尽显",
    desc: "AI无损放大图片2-4倍，智能补充细节保持清晰度。适用于电商产品图、设计素材、社交媒体配图。",
    features: ["2-4倍放大", "AI细节补充", "保持清晰度", "支持多种格式"],
    icon: "🔍", gradient: "from-blue-500 to-indigo-600", accent: "blue", category: "enhance", featured: true,
  },
  {
    slug: "colorize", name: "黑白上色",
    tagline: "让历史重现色彩",
    desc: "智能识别黑白照片内容，自动赋予自然色彩。无论是老照片还是历史影像，都能得到逼真的上色效果。",
    features: ["智能色彩还原", "自然肤色识别", "场景感知", "保留纹理细节"],
    icon: "🎨", gradient: "from-purple-500 to-violet-600", accent: "purple", category: "enhance", featured: true,
  },
  {
    slug: "remove-background", name: "智能抠图",
    tagline: "发丝级精准，一键完成",
    desc: "AI精准识别主体，一键去除图片背景。支持透明背景、白底、自定义背景色，轻松适配各类场景。",
    features: ["发丝级精准", "透明背景输出", "白底/自定义色", "边缘自然平滑"],
    icon: "✂️", gradient: "from-cyan-500 to-blue-600", accent: "cyan", category: "edit", featured: true,
  },
  {
    slug: "object-removal", name: "物体消除",
    tagline: "一键移除，自然无痕",
    desc: "智能去除水印、杂物、路人，AI自动填充背景。效果自然无痕，轻松搞定复杂修图需求。",
    features: ["智能识别", "自然填充", "去水印消路人", "复杂背景修复"],
    icon: "🩹", gradient: "from-emerald-500 to-teal-600", accent: "emerald", category: "edit", featured: true,
  },

  // ===== 扩展工具（导航栏产品下拉） =====
  {
    slug: "image-denoise", name: "图片去噪",
    tagline: "清除噪点与颗粒",
    desc: "AI智能去除图片噪点和颗粒感，同时保留画面细节。适用于低光夜景、手机拍摄、老照片扫描。",
    features: ["智能降噪", "细节保留"],
    icon: "🌙", gradient: "from-indigo-500 to-blue-600", accent: "indigo", category: "restore", featured: false,
  },
  {
    slug: "id-photo", name: "AI证件照",
    tagline: "足不出户专业证件照",
    desc: "AI自动裁剪、换背景色、优化人像。支持一寸、二寸、护照等多种规格。",
    features: ["自动裁剪", "背景换色"],
    icon: "📸", gradient: "from-sky-500 to-blue-600", accent: "sky", category: "edit", featured: false,
  },
  {
    slug: "text-to-image", name: "AI文生图",
    tagline: "文字描述生成图片",
    desc: "输入文字描述，AI生成高质量图片。支持写实、插画、动漫、3D等多种风格。",
    features: ["文字描述生成", "多种风格"],
    icon: "💬", gradient: "from-violet-500 to-purple-600", accent: "violet", category: "generate", featured: false,
  },
  {
    slug: "image-to-image", name: "AI图生图",
    tagline: "参考图创作变体",
    desc: "以上传图片为参考，AI生成风格相似或创意变体的新图片。",
    features: ["参考图引导", "风格迁移"],
    icon: "🖼️", gradient: "from-pink-500 to-rose-600", accent: "pink", category: "generate", featured: false,
  },
  {
    slug: "photo-to-cartoon", name: "照片动漫化",
    tagline: "一键变身动漫角色",
    desc: "AI将真人照片转换为动漫风格，支持日系、美漫、皮克斯、Q版等多种风格。",
    features: ["日系/美漫/皮克斯", "面部特征保留"],
    icon: "🌟", gradient: "from-yellow-500 to-orange-500", accent: "yellow", category: "generate", featured: false,
  },
];

export const FEATURED_TOOLS = ALL_TOOLS.filter((t) => t.featured);
export const EXTRA_TOOLS = ALL_TOOLS.filter((t) => !t.featured);

export function getTool(slug: string): Tool | undefined {
  return ALL_TOOLS.find((t) => t.slug === slug);
}
