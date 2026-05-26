import { GrowthPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";
import { requireSession } from "@/lib/session";

export default async function Growth({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  await requireSession(params.account ? `/growth?account=${params.account}` : "/growth");
  const data = await getDashboardData(params.account);
  return <GrowthPage data={data} />;
}
