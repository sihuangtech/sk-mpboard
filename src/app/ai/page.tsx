import { AiPage } from "@/components/dashboard";
import { getDashboardData } from "@/lib/dashboard-data";
import { requireSession } from "@/lib/session";

export default async function Ai({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;
  await requireSession(params.account ? `/ai?account=${params.account}` : "/ai");
  const data = await getDashboardData(params.account);
  return <AiPage data={data} />;
}
