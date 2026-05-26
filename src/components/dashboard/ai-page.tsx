import { Bot, CalendarDays } from "lucide-react";

import type { DashboardData } from "@/lib/dashboard-data";
import { formatNumber } from "@/lib/format";
import { DashboardShell } from "./shell";
import { EmptyState, MiniStat, Panel } from "./widgets";

export function AiPage({ data }: { data: DashboardData }) {
  const stats = data.stats;

  return (
    <DashboardShell data={data} active="ai">
      {!data.account ? (
        <EmptyState
          title="暂无 AI 分析对象"
          description="请先接入公众号和文章指标，再生成真实 AI 运营诊断。"
        />
      ) : (
        <>
          <AiIntro />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <MiniStat label="文章总数" value={String(stats.articleCount)} />
            <MiniStat label="总阅读" value={formatNumber(stats.reads)} />
            <MiniStat label="总分享" value={formatNumber(stats.shares)} />
            <MiniStat label="篇均阅读" value={formatNumber(stats.avgReads)} />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
            <Panel title="最近一次 AI 分析">
              {data.latestAnalysisHtml ? (
                <div
                  className="prose prose-slate max-w-none"
                  dangerouslySetInnerHTML={{ __html: data.latestAnalysisHtml }}
                />
              ) : (
                <EmptyState
                  title="暂无 AI 分析结果"
                  description="接入真实数据后，可以调用 AI 分析任务生成账号诊断、选题建议和文章复盘。"
                  compact
                />
              )}
            </Panel>
            <AiTaskScope />
          </div>
        </>
      )}
    </DashboardShell>
  );
}

function AiIntro() {
  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
      <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
        <Bot className="size-4" />
        AI 运营顾问
      </div>
      <h2 className="mt-2 text-2xl font-semibold">内容表现诊断与选题策略</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
        系统只会基于数据库中的真实文章指标生成分析；没有采集或导入的数据不会参与计算。
      </p>
    </div>
  );
}

function AiTaskScope() {
  const tasks = ["账号整体诊断", "单篇文章复盘", "低效内容重写建议", "多公众号横向对比", "下周选题日历"];

  return (
    <Panel title="AI 任务范围">
      <div className="space-y-3 text-sm text-slate-600">
        {tasks.map((item) => (
          <div key={item} className="flex items-center gap-2">
            <CalendarDays className="size-4 text-blue-600" />
            {item}
          </div>
        ))}
      </div>
    </Panel>
  );
}
