import type { DashboardData } from "@/lib/dashboard-data";
import { ArticleTable } from "./article-table";
import { DashboardShell } from "./shell";
import { EmptyState } from "./widgets";

export function ArticlesPage({ data }: { data: DashboardData }) {
  return (
    <DashboardShell data={data} active="articles">
      {data.articles.length ? (
        <ArticleTable articles={data.articles} />
      ) : (
        <EmptyState
          title="文章库为空"
          description="这里不会展示示例文章。请通过官方接口采集或后台导出文件导入真实文章数据。"
        />
      )}
    </DashboardShell>
  );
}
