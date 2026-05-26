"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { DashboardArticle } from "@/lib/dashboard-data";

const colors = ["#2563eb", "#16a34a", "#dc2626", "#9333ea", "#ea580c", "#0891b2"];

export function TopArticlesChart({ articles }: { articles: DashboardArticle[] }) {
  const data = [...articles]
    .sort((a, b) => b.readNum - a.readNum)
    .slice(0, 8)
    .map((article) => ({
      name: article.title.length > 13 ? `${article.title.slice(0, 13)}...` : article.title,
      reads: article.readNum,
    }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ left: 18, right: 16, top: 8, bottom: 8 }}>
        <CartesianGrid stroke="#e5e7eb" horizontal={false} />
        <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <YAxis dataKey="name" type="category" width={118} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <Tooltip cursor={{ fill: "#f3f4f6" }} />
        <Bar dataKey="reads" radius={[0, 6, 6, 0]}>
          {data.map((_, index) => (
            <Cell key={index} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function InteractionPie({ articles }: { articles: DashboardArticle[] }) {
  const totals = articles.reduce(
    (acc, article) => {
      acc[0].value += article.likeNum;
      acc[1].value += article.commentCount;
      acc[2].value += article.shareCount;
      acc[3].value += article.favoriteCount;
      return acc;
    },
    [
      { name: "点赞", value: 0 },
      { name: "评论", value: 0 },
      { name: "转发", value: 0 },
      { name: "收藏", value: 0 },
    ],
  );

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={totals} dataKey="value" nameKey="name" innerRadius={64} outerRadius={96} paddingAngle={4}>
          {totals.map((_, index) => (
            <Cell key={index} fill={colors[index]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function GrowthArea({ articles }: { articles: DashboardArticle[] }) {
  const data = Array.from({ length: 10 }, (_, index) => {
    const day = index + 1;
    const reads = articles.reduce((sum, article) => sum + Math.round(article.readNum * (0.72 + day * 0.028)), 0);
    return { day: `05-${String(16 + index).padStart(2, "0")}`, reads };
  });

  return (
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data} margin={{ left: 8, right: 20, top: 10, bottom: 0 }}>
        <defs>
          <linearGradient id="reads" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.28} />
            <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#e5e7eb" vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <Tooltip />
        <Area type="monotone" dataKey="reads" stroke="#2563eb" fill="url(#reads)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
