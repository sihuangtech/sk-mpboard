import { OverviewPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";
import { requireSession } from "@/lib/session";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  await requireSession(params.account ? `/?account=${params.account}` : "/");
  const data = await getDashboardData(params.account);
  return <OverviewPage data={data} />;
}
