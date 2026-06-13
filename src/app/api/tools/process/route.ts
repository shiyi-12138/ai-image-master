import { NextRequest, NextResponse } from "next/server";

/**
 * 公开的图片处理 API — 无需登录
 * POST /api/tools/process
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get("image") as File;
    const tool = formData.get("tool") as string;

    if (!image) {
      return NextResponse.json({ success: false, error: "请上传图片" }, { status: 400 });
    }

    // 限制文件大小 10MB
    if (image.size > 10 * 1024 * 1024) {
      return NextResponse.json({ success: false, error: "图片不能超过 10MB" }, { status: 400 });
    }

    // 限制文件类型
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!allowedTypes.includes(image.type)) {
      return NextResponse.json(
        { success: false, error: "仅支持 PNG/JPG/WebP 格式" },
        { status: 400 }
      );
    }

    // TODO: 接入实际的 AI 处理服务
    // 目前返回原图作为演示
    const buffer = await image.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    const mimeType = image.type || "image/png";
    const resultUrl = `data:${mimeType};base64,${base64}`;

    return NextResponse.json({ success: true, resultUrl });
  } catch (error) {
    console.error("Tools API error:", error);
    return NextResponse.json(
      { success: false, error: "服务器处理失败，请稍后重试" },
      { status: 500 }
    );
  }
}
