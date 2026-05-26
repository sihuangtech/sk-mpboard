import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock3,
  FileText,
  Layers3,
  LineChart,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const featureCards = [
  {
    title: "账号矩阵管理",
    description: "把多个公众号放进同一个工作台，统一查看文章、指标和增长状态。",
    icon: Layers3,
  },
  {
    title: "文章表现追踪",
    description: "阅读、互动、收藏、分享和读完率集中呈现，快速定位高价值内容。",
    icon: FileText,
  },
  {
    title: "增长复盘",
    description: "按日观察内容增量，找到持续带来阅读和转化的文章资产。",
    icon: TrendingUp,
  },
  {
    title: "AI 运营分析",
    description: "围绕账号诊断、单篇复盘和选题方向，沉淀可执行的内容建议。",
    icon: Bot,
  },
];

const highlights = [
  "多公众号数据总览",
  "文章指标排行",
  "每日增长追踪",
  "AI 内容诊断",
];

const previewRows = [
  ["年度选题方法论", "48,200", "+8,340", "8.4%"],
  ["私域增长案例拆解", "31,940", "+2,610", "6.9%"],
  ["行业趋势观察", "22,680", "+1,280", "7.6%"],
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f6f7fb] text-slate-950">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 md:px-8 xl:px-10">
          <Link className="flex items-center gap-3" href="/">
            <span className="flex size-10 items-center justify-center rounded-md bg-slate-950 text-white">
              <BarChart3 className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-4">MpBoard</span>
              <span className="block text-xs text-slate-500">公众号运营数据工作台</span>
            </span>
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            <Link className="hidden rounded-md px-3 py-2 text-slate-600 hover:bg-slate-100 md:block" href="#workflow">
              工作流
            </Link>
            <Link className="hidden rounded-md px-3 py-2 text-slate-600 hover:bg-slate-100 md:block" href="#features">
              功能
            </Link>
            <Link className="rounded-md px-3 py-2 text-slate-600 hover:bg-slate-100" href="/login">
              登录
            </Link>
            <Link
              className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-950 px-4 font-medium text-white hover:bg-slate-800"
              href="/login"
            >
              开始使用
              <ArrowRight className="size-4" />
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.18),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(37,99,235,0.16),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 pb-14 pt-12 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:pb-20 lg:pt-18 xl:px-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-white px-3 py-2 text-sm font-medium text-teal-700 shadow-sm">
              <Sparkles className="size-4" />
              为公众号运营团队设计
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 md:text-6xl">
              让公众号数据从报表变成运营决策
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              MpBoard 集中管理多账号文章表现、增长变化和 AI 内容分析，帮助团队更快发现值得复盘、加推和持续投入的内容。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="inline-flex h-12 items-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-medium text-white hover:bg-slate-800"
                href="/login"
              >
                创建工作台
                <ArrowRight className="size-4" />
              </Link>
              <Link
                className="inline-flex h-12 items-center rounded-md border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
                href="/dashboard"
              >
                进入数据总览
              </Link>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-teal-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <DashboardPreview />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-4 py-6 md:grid-cols-3 md:px-8 xl:px-10">
          {[
            ["内容表现", "阅读、互动、收藏、分享集中对比"],
            ["账号增长", "以每日指标变化观察内容长尾价值"],
            ["团队复盘", "把 AI 分析结果沉淀为运营建议"],
          ].map(([title, description]) => (
            <div key={title} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mt-1 size-2 rounded-full bg-teal-500" />
              <div>
                <div className="font-semibold">{title}</div>
                <div className="mt-1 text-sm text-slate-600">{description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="workflow" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 xl:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-semibold">围绕运营动作组织数据</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              从看整体表现，到追踪增长，再到分析选题和复盘文章，MpBoard 把日常运营判断放在同一条路径里。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["01", "看总览", "先判断账号和文章池的整体健康度。"],
              ["02", "找变化", "再定位新增阅读、互动和分享的来源。"],
              ["03", "做复盘", "最后沉淀选题策略和内容改进建议。"],
            ].map(([step, title, description]) => (
              <article key={step} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-teal-700">{step}</div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 xl:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold">给运营团队的核心能力</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                少做重复整理，多看真正影响内容增长和账号经营的信号。
              </p>
            </div>
            <Link
              className="inline-flex h-11 w-fit items-center gap-2 rounded-md bg-white px-4 text-sm font-medium text-slate-950 hover:bg-slate-100"
              href="/login"
            >
              立即体验
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex size-10 items-center justify-center rounded-md bg-white text-slate-950">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-8 xl:px-10">
          <span>MpBoard · 微信公众号运营数据工作台</span>
          <Link className="font-medium text-slate-950 hover:text-teal-700" href="/login">
            登录工作台
          </Link>
        </div>
      </footer>
    </main>
  );
}

function DashboardPreview() {
  return (
    <div className="relative">
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/70">
        <div className="rounded-lg border border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-red-300" />
              <span className="size-3 rounded-full bg-amber-300" />
              <span className="size-3 rounded-full bg-teal-400" />
            </div>
            <div className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-500">
              mpboard.app/dashboard
            </div>
          </div>
          <div className="grid min-h-[430px] grid-cols-[150px_1fr]">
            <aside className="hidden border-r border-slate-200 bg-white p-4 sm:block">
              <div className="mb-5 flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-md bg-slate-950 text-white">
                  <BarChart3 className="size-4" />
                </div>
                <div className="text-sm font-semibold">MpBoard</div>
              </div>
              {[
                ["总览", BarChart3],
                ["增长", LineChart],
                ["AI", Bot],
                ["文章", FileText],
              ].map(([label, Icon], index) => {
                const TypedIcon = Icon as typeof BarChart3;
                return (
                  <div
                    key={label as string}
                    className={`mb-2 flex items-center gap-2 rounded-md px-3 py-2 text-xs ${
                      index === 0 ? "bg-teal-50 font-medium text-teal-700" : "text-slate-500"
                    }`}
                  >
                    <TypedIcon className="size-3.5" />
                    {label as string}
                  </div>
                );
              })}
            </aside>
            <div className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-500">当前公众号 / 内容运营</div>
                  <div className="text-xl font-semibold">品牌增长实验室</div>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
                  <Users className="size-3.5" />
                  团队工作台
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ["总阅读量", "128,460", "+12,840"],
                  ["互动率", "7.8%", "本周提升"],
                  ["收藏数", "4,962", "高意图信号"],
                ].map(([label, value, note]) => (
                  <div key={label} className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="text-xs text-slate-500">{label}</div>
                    <div className="mt-2 text-xl font-semibold tabular-nums">{value}</div>
                    <div className="mt-1 text-xs text-teal-700">{note}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.78fr]">
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="text-sm font-semibold">阅读趋势</div>
                    <Clock3 className="size-4 text-slate-400" />
                  </div>
                  <div className="flex h-36 items-end gap-2">
                    {[42, 56, 48, 72, 68, 86, 76, 94].map((height, index) => (
                      <div key={index} className="flex flex-1 items-end rounded bg-slate-100">
                        <div
                          className="w-full rounded bg-teal-500"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <div className="text-sm font-semibold">互动占比</div>
                  <div className="mt-5 grid place-items-center">
                    <div className="grid size-28 place-items-center rounded-full border-[18px] border-teal-500 bg-white text-center outline outline-[18px] outline-blue-500/80">
                      <span className="text-lg font-semibold">7.8%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 rounded-lg border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold">
                  文章表现排行
                </div>
                <div className="divide-y divide-slate-100">
                  {previewRows.map(([title, reads, growth, rate]) => (
                    <div
                      key={title}
                      className="grid grid-cols-[1fr_72px_72px_56px] items-center gap-3 px-4 py-3 text-xs"
                    >
                      <div className="truncate font-medium">{title}</div>
                      <div className="text-right tabular-nums text-slate-600">{reads}</div>
                      <div className="text-right tabular-nums text-teal-700">{growth}</div>
                      <div className="text-right tabular-nums text-slate-500">{rate}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
