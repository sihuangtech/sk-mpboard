import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { admin, emailOTP } from "better-auth/plugins";

import { authConfig } from "@/lib/auth-config";
import { sendVerificationOtpEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  appName: "MpBoard",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    requireEmailVerification: authConfig.requireEmailVerification,
  },
  emailVerification: {
    sendOnSignUp: authConfig.sendVerificationOnSignUp,
  },
  session: {
    expiresIn: authConfig.sessionExpiresIn,
    updateAge: authConfig.sessionUpdateAge,
    cookieCache: {
      enabled: true,
      maxAge: authConfig.sessionCookieCacheMaxAge,
    },
  },
  user: {
    modelName: "user",
  },
  plugins: [
    admin({
      defaultRole: authConfig.defaultRole,
      adminRoles: authConfig.adminRoles,
    }),
    emailOTP({
      sendVerificationOTP: sendVerificationOtpEmail,
      sendVerificationOnSignUp: authConfig.sendVerificationOnSignUp,
      overrideDefaultEmailVerification: authConfig.requireEmailVerification,
      otpLength: authConfig.otpLength,
      expiresIn: authConfig.otpExpiresIn,
      storeOTP: authConfig.otpStore as "plain" | "hashed" | "encrypted",
    }),
    nextCookies(),
  ],
});

export type AuthSession = typeof auth.$Infer.Session;
