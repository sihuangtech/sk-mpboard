import { ArticlesPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";

export default async function Articles({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  const data = await getDashboardData(params.account);
  return <ArticlesPage data={data} />;
}
