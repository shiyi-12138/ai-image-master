"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { FadeInSection } from "@/components/fade-in-section";

const demos = [
  { id: 1, title: "人像修复", desc: "模糊老照片一键变清晰", icon: "😊", sub: "模糊不清 → 清晰自然" },
  { id: 2, title: "黑白上色", desc: "智能识别并恢复自然色彩", icon: "🎨", sub: "黑白褪色 → 重现光彩" },
  { id: 3, title: "图片超分", desc: "无损放大 2-4 倍", icon: "🔍", sub: "低分辨率 → 4倍清晰" },
  { id: 4, title: "智能抠图", desc: "AI 精准识别，一秒去背景", icon: "✂️", sub: "杂乱背景 → 纯色背景" },
  { id: 5, title: "物体消除", desc: "涂抹水印杂物，AI 自动填充", icon: "🩹", sub: "有水印杂物 → 干干净净" },
];

export function DemoSection() {
  const [active, setActive] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  // Auto-scroll demo cards
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % demos.length), 4000);
    return () => clearInterval(t);
  }, []);

  const handleMove = (clientX: number, rect: DOMRect) => {
    if (!dragging) return;
    setSliderPos(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <FadeInSection>
      <section className="py-24 overflow-hidden">
        <div className="container max-w-screen-xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="rounded-full px-4 py-2 mb-4 border-primary/20 bg-primary/5">
              <Sparkles className="h-4 w-4 mr-1.5 text-primary" /> 效果演示
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight mb-3">拖拽查看对比效果</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              按住中间滑块左右拖动，查看 AI 处理前后的变化
            </p>
          </div>

          {/* Tool Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {demos.map((d, i) => (
              <motion.button
                key={d.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { setActive(i); setSliderPos(50); }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === active
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                }`}
              >
                <span>{d.icon}</span> {d.title}
              </motion.button>
            ))}
          </div>

          {/* Before/After Slider */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="overflow-hidden max-w-3xl mx-auto shadow-xl">
                <CardContent className="p-0 relative">
                  <div
                    className="relative aspect-[16/10] select-none cursor-col-resize overflow-hidden"
                    onMouseDown={() => setDragging(true)}
                    onMouseUp={() => setDragging(false)}
                    onMouseLeave={() => setDragging(false)}
                    onMouseMove={(e) => handleMove(e.clientX, e.currentTarget.getBoundingClientRect())}
                    onTouchMove={(e) => handleMove(e.touches[0].clientX, e.currentTarget.getBoundingClientRect())}
                  >
                    {/* After (full background) */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background flex items-center justify-center">
                      <div className="text-center p-8">
                        <motion.div
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="text-7xl mb-4"
                        >
                          {demos[active].icon}
                        </motion.div>
                        <p className="text-xl font-bold mb-2">{demos[active].title}</p>
                        <p className="text-sm text-muted-foreground mb-3">{demos[active].desc}</p>
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          <Sparkles className="h-3 w-3" /> AI 增强
                        </span>
                      </div>
                    </div>

                    {/* Before (clipped) */}
                    <div
                      className="absolute inset-0 bg-muted/50 backdrop-blur-sm flex items-center justify-center border-r-2 border-primary"
                      style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                    >
                      <div className="text-center p-8 opacity-60">
                        <div className="text-7xl mb-4 grayscale">📷</div>
                        <p className="text-xl font-bold mb-2">原始图片</p>
                        <p className="text-sm">{demos[active].sub}</p>
                      </div>
                    </div>

                    {/* Slider Handle */}
                    <motion.div
                      animate={{ x: 0 }}
                      className="absolute top-0 bottom-0 flex items-center"
                      style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
                    >
                      <div className="h-24 w-1.5 bg-primary rounded-full shadow-lg" />
                      <div className="absolute -left-3 h-8 w-8 rounded-full bg-primary shadow-lg flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-primary-foreground" />
                      </div>
                    </motion.div>

                    {/* Labels */}
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-background/80 backdrop-blur text-xs">原图</Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary/90 text-primary-foreground text-xs backdrop-blur">处理后</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link href="/zh/dashboard/tools">
              <Button size="lg" className="rounded-full px-8 gap-2 shadow-lg">
                立即上传图片体验 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </FadeInSection>
  );
}
