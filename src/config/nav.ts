import {
  LayoutDashboard, type LucideIcon, Settings, Shield,
  Ticket, UserCog, Users, Wand2, Coins, Headset,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  icon?: LucideIcon;
  description?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

// ============================================
// Marketing 导航配置
// ============================================

import { EXTRA_TOOLS } from "@/config/tools";

/** 产品下拉（扩展工具） */
export const productsNav = EXTRA_TOOLS.map((t) => ({
  title: t.name,
  href: `/tools/${t.slug}`,
  description: t.tagline,
  iconName: t.icon,
}));

/** 主导航链接 */
export const mainNav: NavItem[] = [
  { title: "功能", href: "/tools/photo-restore" },
  { title: "定价", href: "/#pricing" },
  { title: "API", href: "/api" },
  { title: "博客", href: "/blog" },
];

/** "更多" 下拉菜单项 */
export const moreNavItems = [
  { label: "灵感画廊", href: "/gallery", desc: "效果展示与案例" },
  { label: "帮助中心", href: "/help", desc: "教程与常见问题" },
  { label: "企业方案", href: "/enterprise", desc: "定制化部署与支持" },
  { label: "更新日志", href: "/changelog", desc: "产品迭代记录" },
  { label: "关于我们", href: "/about", desc: "团队与使命" },
];

/** Footer 导航 */
export const footerNav = {
  product: [
    { title: "定价", href: "/#pricing" },
    { title: "更新日志", href: "/changelog" },
    { title: "联系我们", href: `mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "202573121@qq.com"}` },
  ] as NavItem[],
  legal: [
    { title: "服务条款", href: "/legal/terms" },
    { title: "隐私政策", href: "/legal/privacy" },
    { title: "Cookie 政策", href: "/legal/cookie-policy" },
  ] as NavItem[],
};

// ============================================
// Dashboard & Admin
// ============================================

export const dashboardNav: NavGroup[] = [{
  title: "控制台", items: [
    { title: "控制面板", href: "/dashboard", icon: LayoutDashboard },
    { title: "工具", href: "/dashboard/tools", icon: Wand2 },
    { title: "积分", href: "/dashboard/credits", icon: Coins },
    { title: "设置", href: "/dashboard/settings", icon: Settings },
    { title: "支持", href: "/dashboard/support", icon: Headset },
  ],
}];

export const adminNav: NavGroup[] = [{
  title: "管理中心", items: [
    { title: "控制面板", href: "/admin", icon: LayoutDashboard },
    { title: "用户管理", href: "/admin/users", icon: Users },
    { title: "工单管理", href: "/admin/tickets", icon: Ticket },
  ],
}];

export const marketingConfig = { mainNav, footerNav, moreNavItems };
export const dashboardConfig = { sidebarNav: dashboardNav };
export const adminConfig = { sidebarNav: adminNav };
