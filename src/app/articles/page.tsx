import { ArticlesPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";
import { requireSession } from "@/lib/session";

export default async function Articles({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  await requireSession(params.account ? `/articles?account=${params.account}` : "/articles");
  const data = await getDashboardData(params.account);
  return <ArticlesPage data={data} />;
}
