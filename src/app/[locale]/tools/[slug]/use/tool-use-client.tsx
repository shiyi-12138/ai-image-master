"use client";

import { ToolUpload } from "@/features/marketing/components/tool-upload";

type Props = {
  tool: { name: string; desc: string };
  toolId: string;
};

export function ToolUseClient({ tool, toolId }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container max-w-screen-xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            在线{tool.name}
          </h1>
          <p className="text-muted-foreground">{tool.desc}</p>
        </div>

        {/* Upload + Processing */}
        <ToolUpload toolId={toolId} toolName={tool.name} toolDesc={tool.desc} />
      </div>
    </div>
  );
}
