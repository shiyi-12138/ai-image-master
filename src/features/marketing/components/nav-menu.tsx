"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import {
  NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { mainNav, moreNavItems } from "@/config";
import { EXTRA_TOOLS } from "@/config/tools";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function NavMenu() {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    const clean = pathname.replace(/^\/[a-z]{2}/, "") || "/";
    return clean === href || clean.startsWith(`${href}/`);
  };

  const navEnter = (key: string) => {
    if (closeTimeoutRef.current) { clearTimeout(closeTimeoutRef.current); closeTimeoutRef.current = null; }
    setOpenDropdown(key);
  };
  const navLeave = (key: string) => {
    closeTimeoutRef.current = setTimeout(() => setOpenDropdown((prev) => (prev === key ? null : prev)), 150);
  };

  return (
    <NavigationMenu onMouseLeave={() => setHoveredItem(null)}>
      <NavigationMenuList className="gap-0">

        {/* ====== 产品下拉 ====== */}
        <NavigationMenuItem className="relative" onMouseEnter={() => navEnter("products")} onMouseLeave={() => navLeave("products")}>
          <button type="button"
            className={cn("relative inline-flex h-9 items-center justify-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
              openDropdown === "products" ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
            onMouseEnter={() => setHoveredItem("products")}>
            {hoveredItem === "products" && (
              <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-md bg-muted"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
            )}
            产品
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", openDropdown === "products" && "rotate-180")} />
          </button>
          <AnimatePresence>
            {openDropdown === "products" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
                onMouseEnter={() => navEnter("products")} onMouseLeave={() => navLeave("products")}>
                <div className="w-[400px] rounded-xl border bg-white p-4 shadow-xl">
                  <div className="grid grid-cols-2 gap-2">
                    {EXTRA_TOOLS.map((t) => (
                      <Link key={t.slug} href={`/tools/${t.slug}`} onClick={() => setOpenDropdown(null)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted">
                        <span className="text-lg">{t.icon}</span>
                        <div>
                          <div className="text-sm font-medium">{t.name}</div>
                          <div className="text-xs text-muted-foreground">{t.tagline}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </NavigationMenuItem>

        {/* ====== 主导航链接 ====== */}
        {mainNav.map((item) => (
          <NavigationMenuItem key={item.href}>
            <NavigationMenuLink asChild>
              <Link href={item.href}
                onMouseEnter={() => setHoveredItem(item.href)}
                className={cn("relative inline-flex h-9 items-center justify-center px-4 py-2 text-sm font-medium transition-colors",
                  isActive(item.href) ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                {hoveredItem === item.href && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-md bg-muted"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                )}
                {item.title}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}

        {/* ====== 更多下拉 ====== */}
        <NavigationMenuItem className="relative" onMouseEnter={() => navEnter("more")} onMouseLeave={() => navLeave("more")}>
          <button type="button"
            className={cn("relative inline-flex h-9 items-center justify-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
              openDropdown === "more" ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
            onMouseEnter={() => setHoveredItem("more")}>
            {hoveredItem === "more" && (
              <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-md bg-muted"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
            )}
            更多
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", openDropdown === "more" && "rotate-180")} />
          </button>
          <AnimatePresence>
            {openDropdown === "more" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
                onMouseEnter={() => navEnter("more")} onMouseLeave={() => navLeave("more")}>
                <div className="w-[340px] rounded-xl border bg-white p-4 shadow-xl">
                  <div className="space-y-1">
                    {moreNavItems.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-muted">
                        <div>
                          <div className="text-sm font-medium">{item.label}</div>
                          <div className="text-xs text-muted-foreground">{item.desc}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  );
}
