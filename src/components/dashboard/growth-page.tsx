import { GrowthArea } from "@/components/charts";
import type { DashboardArticle, DashboardData } from "@/lib/dashboard-data";
import { formatNumber } from "@/lib/format";
import { DashboardShell } from "./shell";
import { EmptyState, HeroStat, Panel } from "./widgets";

export function GrowthPage({ data }: { data: DashboardData }) {
  const stats = data.stats;
  // 每篇文章用“当前阅读 - 每日基准”计算当天增量。
  const ranking = [...data.articles].sort(
    (a, b) => b.readNum - b.baselineReadNum - (a.readNum - a.baselineReadNum),
  );

  return (
    <DashboardShell data={data} active="growth">
      {!data.account || !data.articles.length ? (
        <EmptyState
          title="暂无增长数据"
          description="增长追踪依赖文章指标快照和每日基准。接入真实数据后，这里会显示每日增量排行。"
        />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <HeroStat label="基准阅读量" value={formatNumber(stats.baseline)} />
            <HeroStat label="当前阅读量" value={formatNumber(stats.reads)} />
            <HeroStat
              label="今日增长"
              value={`${stats.growth >= 0 ? "+" : ""}${formatNumber(stats.growth)}`}
              accent
            />
          </div>
          <div className="mt-6">
            <Panel title="近 10 日阅读趋势">
              <GrowthArea articles={data.articles} />
            </Panel>
          </div>
          <GrowthRanking ranking={ranking} />
        </>
      )}
    </DashboardShell>
  );
}

function GrowthRanking({ ranking }: { ranking: DashboardArticle[] }) {
  return (
    <div className="mt-6 rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold">文章增量排行</div>
      <div className="divide-y divide-slate-100">
        {ranking.map((article, index) => {
          const growth = article.readNum - article.baselineReadNum;

          return (
            <div
              key={article.id}
              className="grid grid-cols-[44px_1fr_112px_112px] items-center gap-3 px-4 py-3 text-sm"
            >
              <div className="font-medium text-slate-400">#{index + 1}</div>
              <div className="min-w-0 truncate font-medium">{article.title}</div>
              <div className="text-right tabular-nums text-slate-600">{formatNumber(article.readNum)}</div>
              <div className="text-right font-semibold tabular-nums text-green-700">
                {growth >= 0 ? "+" : ""}
                {formatNumber(growth)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
