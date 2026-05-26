import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { authConfig } from "@/lib/auth-config";
import { prisma } from "@/lib/prisma";

export async function requireAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect(`/login?callbackURL=${encodeURIComponent("/admin")}`);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      role: true,
      banned: true,
    },
  });

  if (!user || !authConfig.adminRoles.includes(user.role ?? "") || user.banned) {
    redirect("/dashboard");
  }

  return session;
}

export function isAdminUser(role?: string | null) {
  return authConfig.adminRoles.includes(role ?? "");
}
