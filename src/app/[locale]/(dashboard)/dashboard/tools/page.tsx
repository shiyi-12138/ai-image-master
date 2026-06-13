"use client";
import { useState, useRef, useCallback } from "react";
import { Upload, X, Sparkles, Download, ImageIcon, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const TOOLS = [
  { id: "face_restore", name: "人像修复", icon: "😊", desc: "模糊照片变清晰" },
  { id: "super_resolution", name: "图片超分", icon: "🔍", desc: "无损放大2-4倍" },
  { id: "colorize", name: "黑白上色", icon: "🎨", desc: "恢复自然色彩" },
  { id: "remove_bg", name: "智能抠图", icon: "✂️", desc: "一键去背景" },
  { id: "inpaint", name: "物体消除", icon: "🩹", desc: "去除水印杂物" },
];

export default function ToolsPage() {
  const [tool, setTool] = useState(TOOLS[0]);
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return setError("请上传图片文件");
    setImageFile(file); setError(""); setResult(null);
    const r = new FileReader();
    r.onload = e => setImage(e.target?.result as string);
    r.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) handleUpload(f);
  }, [handleUpload]);

  const handleProcess = async () => {
    if (!imageFile) return;
    setProcessing(true); setError("");
    try {
      const fd = new FormData();
      fd.append("image", imageFile);
      fd.append("tool", tool.id);
      const r = await fetch("/api/tools/process", { method: "POST", body: fd });
      const d = await r.json();
      d.success ? setResult(d.resultUrl) : setError(d.error || "处理失败");
    } catch { setError("网络错误"); }
    setProcessing(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI 图片处理</h1>
        <p className="text-muted-foreground mt-1">选择工具，上传图片，一键处理</p>
      </div>

      {/* Tool Selector */}
      <div className="flex flex-wrap gap-2">
        {TOOLS.map(t => (
          <Button
            key={t.id}
            variant={tool.id === t.id ? "default" : "outline"}
            size="sm"
            onClick={() => { setTool(t); setResult(null); }}
          >
            <span className="mr-1">{t.icon}</span> {t.name}
          </Button>
        ))}
      </div>

      {/* Upload/Result Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Before */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-sm font-medium mb-3">原图</h3>
            {!image ? (
              <div
                onDrop={handleDrop}
                onDragOver={e => e.preventDefault()}
                onClick={() => inputRef.current?.click()}
                className="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-12 h-64
                           bg-muted/30 hover:bg-muted/50 hover:border-primary/30 transition-colors cursor-pointer"
              >
                <Upload className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium">点击或拖拽上传图片</p>
                <p className="text-xs text-muted-foreground">PNG / JPG / WebP，最大 10MB</p>
              </div>
            ) : (
              <div className="relative aspect-square rounded-lg bg-muted overflow-hidden">
                <img src={image} alt="原图" className="w-full h-full object-contain" />
                {!processing && !result && (
                  <button onClick={() => { setImage(null); setImageFile(null); }}
                    className="absolute top-2 right-2 p-1 rounded-full bg-background/80 hover:bg-background">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
            <input ref={inputRef} type="file" accept="image/*" className="hidden"
              onChange={e => e.target.files?.[0] && handleUpload(e.target.files[0])} />
          </CardContent>
        </Card>

        {/* After */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium">处理后</h3>
              {result && (
                <a href={result} download>
                  <Button size="sm" variant="outline">
                    <Download className="h-3 w-3 mr-1" />下载
                  </Button>
                </a>
              )}
            </div>
            <div className="aspect-square rounded-lg bg-muted overflow-hidden flex items-center justify-center">
              {processing ? (
                <div className="text-center">
                  <div className="h-10 w-10 mx-auto animate-spin rounded-full border-4 border-primary border-t-transparent" />
                  <p className="text-sm text-muted-foreground mt-3">AI 处理中...</p>
                </div>
              ) : result ? (
                <img src={result} alt="结果" className="w-full h-full object-contain" />
              ) : (
                <p className="text-sm text-muted-foreground">
                  {image ? "点击下方按钮开始处理" : "请先上传图片"}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      {image && (
        <div className="flex justify-center gap-3">
          {result ? (
            <>
              <Button variant="outline" onClick={() => { setResult(null); setProcessing(false); }}>
                <RefreshCw className="h-4 w-4 mr-1" />重新处理
              </Button>
              <a href={result} download><Button><Download className="h-4 w-4 mr-1" />下载结果</Button></a>
            </>
          ) : (
            <Button onClick={handleProcess} disabled={processing} size="lg">
              <Sparkles className="h-4 w-4 mr-1" />
              {processing ? "处理中..." : "开始处理"}
            </Button>
          )}
        </div>
      )}

      {error && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="py-3 text-sm text-destructive">{error}</CardContent>
        </Card>
      )}
    </div>
  );
}
