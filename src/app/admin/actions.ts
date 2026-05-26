"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireAdmin } from "@/lib/admin";
import { auth } from "@/lib/auth";
import { authConfig } from "@/lib/auth-config";
import { prisma } from "@/lib/prisma";

const createUserSchema = z.object({
  name: z.string().optional(),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.string().min(1),
});

const userIdSchema = z.object({
  userId: z.string().min(1),
});

export async function createUserAction(formData: FormData) {
  await requireAdmin();
  const input = createUserSchema.parse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });
  assertAllowedRole(input.role);

  const result = await auth.api.createUser({
    body: {
      name: input.name?.trim() || getDefaultName(input.email),
      email: input.email,
      password: input.password,
    },
  });

  await prisma.user.update({
    where: { id: result.user.id },
    data: {
      role: input.role,
      emailVerified: true,
    },
  });

  revalidatePath("/admin");
}

function getDefaultName(email: string) {
  return email.split("@")[0] || "MpBoard User";
}

export async function setUserRoleAction(formData: FormData) {
  const session = await requireAdmin();
  const input = userIdSchema
    .extend({
      role: z.string().min(1),
    })
    .parse({
      userId: formData.get("userId"),
      role: formData.get("role"),
    });
  assertAllowedRole(input.role);

  if (input.userId === session.user.id && !authConfig.adminRoles.includes(input.role)) {
    throw new Error("不能移除自己的管理员权限。");
  }

  await prisma.user.update({
    where: { id: input.userId },
    data: { role: input.role },
  });

  revalidatePath("/admin");
}

function assertAllowedRole(role: string) {
  const allowedRoles = new Set([authConfig.defaultRole, ...authConfig.adminRoles]);
  if (!allowedRoles.has(role)) {
    throw new Error("无效的用户角色。");
  }
}

export async function banUserAction(formData: FormData) {
  const session = await requireAdmin();
  const input = userIdSchema.parse({
    userId: formData.get("userId"),
  });

  if (input.userId === session.user.id) {
    throw new Error("不能封禁自己的账号。");
  }

  await prisma.user.update({
    where: { id: input.userId },
    data: {
      banned: true,
      banReason: "管理员封禁",
      banExpires: null,
    },
  });
  await prisma.session.deleteMany({
    where: { userId: input.userId },
  });

  revalidatePath("/admin");
}

export async function unbanUserAction(formData: FormData) {
  await requireAdmin();
  const input = userIdSchema.parse({
    userId: formData.get("userId"),
  });

  await prisma.user.update({
    where: { id: input.userId },
    data: {
      banned: false,
      banReason: null,
      banExpires: null,
    },
  });

  revalidatePath("/admin");
}
