import Link from "next/link";
import { ArrowLeft, ShieldCheck, UserPlus, Users } from "lucide-react";

import {
  banUserAction,
  createUserAction,
  setUserRoleAction,
  unbanUserAction,
} from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";
import { authConfig } from "@/lib/auth-config";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  await requireAdmin();
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      emailVerified: true,
      banned: true,
      createdAt: true,
    },
  });
  const roleOptions = Array.from(new Set([authConfig.defaultRole, ...authConfig.adminRoles]));

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <div>
            <Link className="mb-2 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-950" href="/dashboard">
              <ArrowLeft className="size-4" />
              返回工作台
            </Link>
            <h1 className="text-2xl font-semibold">系统管理</h1>
          </div>
          <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
            <ShieldCheck className="size-4 text-teal-600" />
            管理员后台
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:px-8 xl:grid-cols-[360px_1fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 font-semibold">
            <UserPlus className="size-5 text-teal-600" />
            创建账号
          </div>
          <form action={createUserAction} className="mt-5 grid gap-4">
            <label className="grid gap-2 text-sm font-medium">
              姓名
              <input className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-teal-600" name="name" placeholder="不填则使用邮箱前缀" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              邮箱
              <input className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-teal-600" name="email" required type="email" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              初始密码
              <input className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-teal-600" minLength={8} name="password" required type="password" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              角色
              <select className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-teal-600" name="role" defaultValue={authConfig.defaultRole}>
                {roleOptions.map((role) => (
                  <option key={role} value={role}>
                    {getRoleLabel(role)}
                  </option>
                ))}
              </select>
            </label>
            <button className="h-10 rounded-md bg-slate-950 text-sm font-medium text-white hover:bg-slate-800" type="submit">
              创建账号
            </button>
          </form>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div className="flex items-center gap-2 font-semibold">
              <Users className="size-5 text-teal-600" />
              用户管理
            </div>
            <span className="text-sm text-slate-500">{users.length} 个账号</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">用户</th>
                  <th className="px-5 py-3">角色</th>
                  <th className="px-5 py-3">邮箱状态</th>
                  <th className="px-5 py-3">账号状态</th>
                  <th className="px-5 py-3 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-5 py-4">
                      <div className="font-medium">{user.name}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </td>
                    <td className="px-5 py-4">
                      <form action={setUserRoleAction} className="flex items-center gap-2">
                        <input name="userId" type="hidden" value={user.id} />
                        <select className="h-9 rounded-md border border-slate-300 px-2" defaultValue={user.role ?? authConfig.defaultRole} name="role">
                          {roleOptions.map((role) => (
                            <option key={role} value={role}>
                              {getRoleLabel(role)}
                            </option>
                          ))}
                        </select>
                        <button className="h-9 rounded-md border border-slate-300 px-3 hover:bg-slate-50" type="submit">
                          保存
                        </button>
                      </form>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{user.emailVerified ? "已验证" : "未验证"}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-md px-2 py-1 text-xs ${user.banned ? "bg-red-50 text-red-700" : "bg-teal-50 text-teal-700"}`}>
                        {user.banned ? "已封禁" : "正常"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      {user.banned ? (
                        <form action={unbanUserAction}>
                          <input name="userId" type="hidden" value={user.id} />
                          <button className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50" type="submit">
                            解封
                          </button>
                        </form>
                      ) : (
                        <form action={banUserAction}>
                          <input name="userId" type="hidden" value={user.id} />
                          <button className="rounded-md border border-red-200 px-3 py-2 text-red-700 hover:bg-red-50" type="submit">
                            封禁
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

function getRoleLabel(role: string) {
  if (authConfig.adminRoles.includes(role)) {
    return `${role}（管理员）`;
  }
  if (role === authConfig.defaultRole) {
    return `${role}（普通用户）`;
  }
  return role;
}
