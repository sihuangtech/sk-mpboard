"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, BarChart3, Loader2 } from "lucide-react";

import { authClient } from "@/lib/auth-client";

type Mode = "login" | "register";

export function AuthCard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>("login");
  const [error, setError] = useState<string | null>(null);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const callbackURL = normalizeCallbackUrl(searchParams.get("callbackURL"));

  function handleSubmit(formData: FormData) {
    setError(null);
    setNotice(null);
    const email = String(formData.get("email") ?? "").trim();
    const name = getDefaultName(email);
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (mode === "register" && password !== confirmPassword) {
      setError("两次输入的密码不一致。");
      return;
    }

    startTransition(async () => {
      const result =
        mode === "register"
          ? await authClient.signUp.email({
              name,
              email,
              password,
              callbackURL,
            })
          : await authClient.signIn.email({
              email,
              password,
              callbackURL,
              rememberMe: true,
            });

      if (result.error) {
        setError(toAuthMessage(result.error.message));
        return;
      }

      if (mode === "register") {
        setPendingEmail(email);
        setNotice("验证码已发送，请检查邮箱。");
        return;
      }

      router.replace(callbackURL);
      router.refresh();
    });
  }

  function handleVerify(formData: FormData) {
    if (!pendingEmail) {
      return;
    }

    setError(null);
    setNotice(null);
    const otp = String(formData.get("otp") ?? "").trim();

    startTransition(async () => {
      const result = await authClient.emailOtp.verifyEmail({
        email: pendingEmail,
        otp,
      });

      if (result.error) {
        setError(toAuthMessage(result.error.message));
        return;
      }

      router.replace(callbackURL);
      router.refresh();
    });
  }

  function handleResendOtp() {
    if (!pendingEmail) {
      return;
    }

    setError(null);
    setNotice(null);

    startTransition(async () => {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email: pendingEmail,
        type: "email-verification",
      });

      if (result.error) {
        setError(toAuthMessage(result.error.message));
        return;
      }

      setNotice("新的验证码已发送，请检查邮箱。");
    });
  }

  return (
    <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <Link
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950"
        href="/"
      >
        <ArrowLeft className="size-4" />
        返回首页
      </Link>
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-md bg-blue-600 text-white">
          <BarChart3 className="size-5" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">
            {mode === "login" ? "登录 MpBoard" : "注册 MpBoard"}
          </h1>
          <p className="text-sm text-slate-500">
            {mode === "login"
              ? "使用账号进入数据工作台。"
              : "输入邮箱和密码后，通过验证码完成注册。"}
          </p>
        </div>
      </div>

      {pendingEmail ? (
        <form action={handleVerify} className="mt-6 grid gap-4">
          <div className="rounded-md border border-teal-200 bg-teal-50 px-3 py-2 text-sm text-teal-800">
            {notice ?? `验证码已发送到 ${pendingEmail}`}
          </div>
          <p className="text-sm text-slate-500">请输入邮箱验证码完成注册。</p>
          <label className="grid gap-2 text-sm font-medium">
            邮箱验证码
            <input
              className="h-10 rounded-md border border-slate-300 px-3 tracking-[0.3em] outline-none focus:border-blue-600"
              inputMode="numeric"
              maxLength={6}
              name="otp"
              placeholder="000000"
              required
            />
          </label>
          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}
          <button
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isPending}
            type="submit"
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            验证并进入
          </button>
          <button
            className="h-10 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
            disabled={isPending}
            onClick={handleResendOtp}
            type="button"
          >
            重新发送验证码
          </button>
          <button
            className="h-10 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
            onClick={() => {
              setPendingEmail(null);
              setError(null);
              setNotice(null);
            }}
            type="button"
          >
            返回登录/注册
          </button>
        </form>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 rounded-md bg-slate-100 p-1 text-sm">
        <button
          className={`rounded px-3 py-2 font-medium ${
            mode === "login" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500"
          }`}
          onClick={() => {
            setMode("login");
            setError(null);
            setNotice(null);
          }}
          type="button"
        >
          登录
        </button>
        <button
          className={`rounded px-3 py-2 font-medium ${
            mode === "register" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500"
          }`}
          onClick={() => {
            setMode("register");
            setError(null);
            setNotice(null);
          }}
          type="button"
        >
          注册
        </button>
      </div>

      <form action={handleSubmit} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          邮箱
          <input
            autoComplete="email"
            className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-600"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          密码
          <input
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-600"
            minLength={8}
            name="password"
            placeholder="至少 8 位"
            required
            type="password"
          />
        </label>
        {mode === "register" && (
          <label className="grid gap-2 text-sm font-medium">
            确认密码
            <input
              autoComplete="new-password"
              className="h-10 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-600"
              minLength={8}
              name="confirmPassword"
              placeholder="再次输入密码"
              required
              type="password"
            />
          </label>
        )}

        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          className="flex h-10 items-center justify-center gap-2 rounded-md bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          type="submit"
        >
          {isPending && <Loader2 className="size-4 animate-spin" />}
          {mode === "login" ? "登录" : "发送验证码"}
        </button>
      </form>
        </>
      )}
    </section>
  );
}

function normalizeCallbackUrl(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard";
  }
  return value;
}

function getDefaultName(email: string) {
  return email.split("@")[0] || "MpBoard User";
}

function toAuthMessage(message?: string) {
  if (!message) {
    return "认证失败，请稍后重试。";
  }

  const normalized = message.toLowerCase();
  if (normalized.includes("invalid email or password")) {
    return "邮箱或密码不正确。";
  }
  if (normalized.includes("user already exists")) {
    return "该邮箱已经注册，请直接登录。";
  }
  if (normalized.includes("password")) {
    return "密码不符合要求，请至少输入 8 位。";
  }
  return message;
}
