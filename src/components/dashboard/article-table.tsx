import type { DashboardArticle } from "@/lib/dashboard-data";
import { formatNumber, formatPercent } from "@/lib/format";

export function ArticleTable({
  articles,
  compact = false,
}: {
  articles: DashboardArticle[];
  compact?: boolean;
}) {
  // 表格默认按阅读量倒序展示，后续接入服务端分页时也沿用这个排序规则。
  const sorted = [...articles].sort((a, b) => b.readNum - a.readNum);

  return (
    <section className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <h2 className="text-sm font-semibold">全部文章</h2>
        <span className="text-xs text-slate-500">{sorted.length} 篇</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">标题</th>
              <th className="px-4 py-3">分类</th>
              <th className="px-4 py-3 text-right">阅读</th>
              <th className="px-4 py-3 text-right">点赞</th>
              <th className="px-4 py-3 text-right">评论</th>
              <th className="px-4 py-3 text-right">转发</th>
              <th className="px-4 py-3 text-right">收藏</th>
              {!compact && <th className="px-4 py-3 text-right">读完率</th>}
              <th className="px-4 py-3 text-right">发布日期</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((article) => (
              <tr key={article.id} className="hover:bg-slate-50">
                <td className="max-w-[360px] truncate px-4 py-3 font-medium">
                  {article.title}
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {article.category ?? "--"}
                </td>
                <Metric value={article.readNum} />
                <Metric value={article.likeNum} />
                <Metric value={article.commentCount} />
                <Metric value={article.shareCount} />
                <Metric value={article.favoriteCount} />
                {!compact && (
                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatPercent(article.completionRate)}
                  </td>
                )}
                <td className="px-4 py-3 text-right text-slate-500">
                  {article.publishDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Metric({ value }: { value: number }) {
  return (
    <td className="px-4 py-3 text-right tabular-nums">
      {formatNumber(value)}
    </td>
  );
}
