import React from "react";
import {
  Activity,
  Cpu,
  FileText,
  FolderKanban,
  GitBranch,
  Layers,
  MessageSquare,
  RefreshCw,
  Sliders,
  Sparkles,
} from "lucide-react";
import type { CapabilityItem } from "@/data/githena";

export function CapabilityIcon({
  name,
  size = 20,
}: {
  name: CapabilityItem["iconName"];
  size?: number;
}) {
  switch (name) {
    case "refresh":
      return <RefreshCw size={size} aria-hidden="true" />;
    case "activity":
      return <Activity size={size} aria-hidden="true" />;
    case "folder":
      return <FolderKanban size={size} aria-hidden="true" />;
    case "layers":
      return <Layers size={size} aria-hidden="true" />;
    case "fileText":
      return <FileText size={size} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={size} aria-hidden="true" />;
    case "messageSquare":
      return <MessageSquare size={size} aria-hidden="true" />;
    case "gitBranch":
      return <GitBranch size={size} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles size={size} aria-hidden="true" />;
    case "sliders":
      return <Sliders size={size} aria-hidden="true" />;
  }
}
