import { OverviewPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";
import { requireSession } from "@/lib/session";

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  await requireSession(params.account ? `/dashboard?account=${params.account}` : "/dashboard");
  const data = await getDashboardData(params.account);
  return <OverviewPage data={data} />;
}
