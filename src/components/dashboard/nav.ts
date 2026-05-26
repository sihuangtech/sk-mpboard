import { BarChart3, Bot, FileText, LineChart } from "lucide-react";

export type PageKey = "overview" | "growth" | "ai" | "articles";

export const nav = [
  { key: "overview", label: "数据总览", href: "/", icon: BarChart3 },
  { key: "growth", label: "增长追踪", href: "/growth", icon: LineChart },
  { key: "ai", label: "AI 分析", href: "/ai", icon: Bot },
  { key: "articles", label: "文章库", href: "/articles", icon: FileText },
] satisfies { key: PageKey; label: string; href: string; icon: typeof BarChart3 }[];

export function accountHref(path: string, accountId: string) {
  return path === "/" ? `/?account=${accountId}` : `${path}?account=${accountId}`;
}
