import { BarChart3 } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-md bg-blue-600 text-white">
            <BarChart3 className="size-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">登录 MpBoard</h1>
            <p className="text-sm text-slate-500">账户系统接口预留，下一步接入 Better Auth。</p>
          </div>
        </div>
        <form className="mt-6 grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            邮箱
            <input className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-600" placeholder="you@example.com" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            密码
            <input className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-600" placeholder="请输入密码" type="password" />
          </label>
          <button className="h-10 rounded-md bg-blue-600 text-sm font-medium text-white hover:bg-blue-700" type="button">
            登录
          </button>
        </form>
      </section>
    </main>
  );
}
