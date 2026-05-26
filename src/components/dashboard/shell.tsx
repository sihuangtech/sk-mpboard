import Link from "next/link";
import { ChevronDown, LogOut, Settings, Users } from "lucide-react";

import type { DashboardAccount, DashboardData } from "@/lib/dashboard-data";
import { accountHref, nav, type PageKey } from "./nav";
import { ConnectionError } from "./widgets";

export function DashboardShell({
  data,
  active,
  children,
}: {
  data: DashboardData;
  active: PageKey;
  children: React.ReactNode;
}) {
  const account = data.account;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white lg:block">
        <div className="flex h-full flex-col">
          <Brand />
          <div className="px-4 py-4">
            <AccountSwitcher active={active} account={account} accounts={data.accounts} />
          </div>
          <SideNav active={active} accountId={account?.id} />
          <SideActions />
        </div>
      </aside>
      <main className="lg:pl-72">
        <Header account={account} />
        <div className="px-4 py-6 md:px-8">
          {data.connectionError ? <ConnectionError message={data.connectionError} /> : children}
        </div>
      </main>
    </div>
  );
}

function Brand() {
  return (
    <div className="border-b border-slate-200 px-6 py-5">
      <div className="text-lg font-semibold">MpBoard</div>
      <div className="mt-1 text-sm text-slate-500">微信公众号数据工作台</div>
    </div>
  );
}

function Header({ account }: { account: DashboardAccount | null }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm text-slate-500">
            {account ? `当前公众号 / ${account.industry ?? "未设置行业"}` : "尚未接入公众号"}
          </div>
          <h1 className="text-2xl font-semibold">{account?.name ?? "MpBoard"}</h1>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
          <Users className="size-4" />
          正式数据模式
        </div>
      </div>
    </header>
  );
}

function SideNav({ active, accountId }: { active: PageKey; accountId?: string }) {
  return (
    <nav className="grid gap-1 px-4">
      {nav.map((item) => {
        const Icon = item.icon;
        const href = accountId ? accountHref(item.href, accountId) : item.href;

        return (
          <Link
            key={item.key}
            href={href}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm ${
              active === item.key ? "bg-blue-50 font-medium text-blue-700" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SideActions() {
  return (
    <div className="mt-auto border-t border-slate-200 p-4">
      <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-500 hover:bg-slate-50">
        <Settings className="size-4" />
        系统设置
      </button>
      <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-500 hover:bg-slate-50">
        <LogOut className="size-4" />
        退出登录
      </button>
    </div>
  );
}

function AccountSwitcher({
  active,
  account,
  accounts,
}: {
  active: PageKey;
  account: DashboardAccount | null;
  accounts: DashboardAccount[];
}) {
  if (!account) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-sm text-slate-500">
        暂无公众号
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-md bg-blue-600 text-sm font-bold text-white">
          {account.name.slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">{account.name}</div>
          <div className="truncate text-xs text-slate-500">{account.handle ?? "未设置原始 ID"}</div>
        </div>
        <ChevronDown className="size-4 text-slate-400" />
      </div>
      <div className="mt-3 grid gap-1">
        {accounts.map((item) => (
          <Link
            key={item.id}
            href={accountHref(nav.find((entry) => entry.key === active)?.href ?? "/", item.id)}
            className={`rounded-md px-2 py-1.5 text-xs ${
              item.id === account.id ? "bg-white font-medium text-blue-700 shadow-sm" : "text-slate-500 hover:bg-white"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
