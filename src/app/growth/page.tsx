import { GrowthPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";

export default async function Growth({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  const data = await getDashboardData(params.account);
  return <GrowthPage data={data} />;
}
