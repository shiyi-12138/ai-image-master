"use client";

import { useState, useRef, useCallback } from "react";
import {
  Upload, X, Sparkles, Download, ImageIcon,
  ArrowRight, Check, Wand2, RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  toolId: string;
  toolName: string;
  toolDesc: string;
};

export function ToolUpload({ toolId, toolName, toolDesc }: Props) {
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return setError("请上传图片文件");
    setImageFile(file); setError(""); setResult(null);
    const r = new FileReader();
    r.onload = (e) => setImage(e.target?.result as string);
    r.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const handleProcess = async () => {
    if (!imageFile) return;
    setProcessing(true); setError("");
    try {
      const fd = new FormData();
      fd.append("image", imageFile);
      fd.append("tool", toolId);
      const r = await fetch("/api/tools/process", { method: "POST", body: fd });
      const d = await r.json();
      d.success ? setResult(d.resultUrl) : setError(d.error || "处理失败");
    } catch { setError("网络错误，请重试"); }
    setProcessing(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4">
      {/* Upload + Result Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload / Before */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">上传图片</span>
              {image && !processing && !result && (
                <button
                  onClick={() => { setImage(null); setImageFile(null); }}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {!image ? (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onClick={() => inputRef.current?.click()}
                className={`flex flex-col items-center justify-center gap-4 p-12 min-h-[320px] cursor-pointer transition-all duration-200 ${
                  dragging
                    ? "bg-primary/5 border-primary/40 scale-[1.02]"
                    : "bg-muted/20 hover:bg-muted/30"
                }`}
              >
                <motion.div
                  animate={dragging ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
                  className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center"
                >
                  <Upload className="h-7 w-7 text-primary" />
                </motion.div>
                <div className="text-center">
                  <p className="text-base font-semibold text-foreground">
                    拖拽图片到此处，或点击上传
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    支持 PNG / JPG / WebP，最大 10MB
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative aspect-square bg-muted/30 overflow-hidden group">
                {image.startsWith("data:") ? (
                  <img src={image} alt="原图" className="w-full h-full object-contain" />
                ) : (
                  <ImageIcon className="h-16 w-16 text-muted-foreground absolute inset-0 m-auto" />
                )}
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
              </div>
            )}
          </div>
        </motion.div>

        {/* Result / After */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden shadow-sm h-full">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">处理结果</span>
              {result && (
                <motion.a
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  href={result}
                  download
                >
                  <Button size="sm" variant="outline" className="rounded-full">
                    <Download className="h-3 w-3 mr-1" />下载
                  </Button>
                </motion.a>
              )}
            </div>

            <div className="flex items-center justify-center min-h-[320px]">
              <AnimatePresence mode="wait">
                {processing ? (
                  <motion.div
                    key="processing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="h-12 w-12 mx-auto rounded-full border-[3px] border-primary/20 border-t-primary"
                    />
                    <p className="text-sm text-muted-foreground mt-4 font-medium">
                      AI 正在处理中...
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">预计需要 10-30 秒</p>
                  </motion.div>
                ) : result ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full h-full flex items-center justify-center bg-muted/30"
                  >
                    {result.startsWith("data:") ? (
                      <img src={result} alt="处理结果" className="w-full h-full object-contain rounded-b-2xl" />
                    ) : (
                      <ImageIcon className="h-16 w-16 text-muted-foreground" />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-muted/30 flex items-center justify-center mb-3">
                      <Sparkles className="h-7 w-7 text-muted-foreground/40" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {image ? "点击下方按钮开始处理" : "请先上传图片"}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Process Button */}
      {image && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center gap-3 mt-6"
        >
          {result ? (
            <>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8"
                onClick={() => { setResult(null); setProcessing(false); }}
              >
                <RefreshCw className="h-4 w-4 mr-2" />重新处理
              </Button>
              <a href={result} download>
                <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/25">
                  <Download className="h-4 w-4 mr-2" />下载结果
                </Button>
              </a>
            </>
          ) : (
            <Button
              size="lg"
              className="rounded-full px-10 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
              onClick={handleProcess}
              disabled={processing}
            >
              <Sparkles className="h-5 w-5 mr-2" />
              {processing ? "处理中..." : `开始${toolName}`}
            </Button>
          )}
        </motion.div>
      )}

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-4 rounded-xl border border-destructive/20 bg-destructive/5 text-sm text-destructive text-center"
        >
          {error}
        </motion.div>
      )}
    </div>
  );
}
