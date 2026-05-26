import { Database } from "lucide-react";

export function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function HeroStat({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 text-center">
      <div className="text-sm text-slate-500">{label}</div>
      <div
        className={`mt-3 text-4xl font-semibold tabular-nums ${
          accent ? "text-green-700" : ""
        }`}
      >
        {value}
      </div>
    </section>
  );
}

export function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-2 text-xl font-semibold">{value}</div>
    </section>
  );
}

export function EmptyState({
  title,
  description,
  compact = false,
}: {
  title: string;
  description: string;
  compact?: boolean;
}) {
  return (
    <section
      className={`rounded-lg border border-dashed border-slate-300 bg-white text-center ${
        compact ? "p-8" : "p-12"
      }`}
    >
      <Database className="mx-auto size-9 text-slate-400" />
      <h2 className="mt-3 text-lg font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
        {description}
      </p>
    </section>
  );
}

export function ConnectionError({ message }: { message: string }) {
  return (
    <section className="rounded-lg border border-red-200 bg-red-50 p-5">
      <h2 className="font-semibold text-red-900">数据库不可用</h2>
      <p className="mt-2 text-sm leading-6 text-red-700">{message}</p>
      <p className="mt-2 text-sm text-red-700">
        请确认 PostgreSQL 已启动，且 `.env` 中的 `DATABASE_URL` 指向真实数据库。
      </p>
    </section>
  );
}
