import { InteractionPie, TopArticlesChart } from "@/components/charts";
import type { DashboardData } from "@/lib/dashboard-data";
import { formatNumber, formatPercent } from "@/lib/format";
import { ArticleTable } from "./article-table";
import { DashboardShell } from "./shell";
import { EmptyState, Panel } from "./widgets";

export function OverviewPage({ data }: { data: DashboardData }) {
  const stats = data.stats;
  const cards = [
    ["总阅读量", formatNumber(stats.reads), `今日 ${stats.growth >= 0 ? "+" : ""}${formatNumber(stats.growth)}`],
    ["互动率", formatPercent(stats.interactionRate), "点赞/评论/转发/收藏"],
    ["分享率", formatPercent(stats.shareRate), `${formatNumber(stats.shares)} 次分享`],
    ["平均读完率", formatPercent(stats.completionRate), "按文章均值计算"],
    ["篇均阅读", formatNumber(stats.avgReads), `${stats.articleCount} 篇文章`],
    ["总收藏", formatNumber(stats.favorites), "强需求内容信号"],
  ];

  return (
    <DashboardShell data={data} active="overview">
      {!data.account ? (
        <EmptyState
          title="还没有接入公众号"
          description="系统现在只读取数据库中的真实公众号和文章数据。请先创建公众号并导入或采集数据。"
        />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {cards.map(([label, value, sub]) => (
              <section key={label} className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="text-xs font-medium uppercase text-slate-500">{label}</div>
                <div className="mt-3 text-2xl font-semibold">{value}</div>
                <div className="mt-1 text-xs text-slate-500">{sub}</div>
              </section>
            ))}
          </div>
          <OverviewContent data={data} />
        </>
      )}
    </DashboardShell>
  );
}

function OverviewContent({ data }: { data: DashboardData }) {
  if (!data.articles.length) {
    return (
      <EmptyState
        title="暂无文章指标"
        description="当前公众号已经存在，但还没有文章和指标快照。请先导入后台导出的数据或运行采集任务。"
      />
    );
  }

  return (
    <>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="阅读量 TOP 文章">
          <TopArticlesChart articles={data.articles} />
        </Panel>
        <Panel title="互动指标占比">
          <InteractionPie articles={data.articles} />
        </Panel>
      </div>
      <ArticleTable articles={data.articles} compact />
    </>
  );
}
