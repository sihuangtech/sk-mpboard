import { OverviewPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  const data = await getDashboardData(params.account);
  return <OverviewPage data={data} />;
}
