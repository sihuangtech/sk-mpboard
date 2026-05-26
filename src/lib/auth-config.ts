export const authConfig = {
  defaultRole: process.env.AUTH_DEFAULT_ROLE ?? "user",
  adminRoles: splitCsv(process.env.AUTH_ADMIN_ROLES ?? "admin"),
  requireEmailVerification: readBoolean(process.env.AUTH_REQUIRE_EMAIL_VERIFICATION, true),
  sendVerificationOnSignUp: readBoolean(process.env.AUTH_SEND_VERIFICATION_ON_SIGN_UP, true),
  sessionExpiresIn: readNumber(process.env.AUTH_SESSION_EXPIRES_IN_SECONDS, 60 * 60 * 24 * 7),
  sessionUpdateAge: readNumber(process.env.AUTH_SESSION_UPDATE_AGE_SECONDS, 60 * 60 * 24),
  sessionCookieCacheMaxAge: readNumber(process.env.AUTH_SESSION_COOKIE_CACHE_MAX_AGE_SECONDS, 5 * 60),
  otpLength: readNumber(process.env.AUTH_OTP_LENGTH, 6),
  otpExpiresIn: readNumber(process.env.AUTH_OTP_EXPIRES_IN_SECONDS, 5 * 60),
  otpStore: process.env.AUTH_OTP_STORE ?? "hashed",
};

function splitCsv(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function readBoolean(value: string | undefined, fallback: boolean) {
  if (value === undefined) {
    return fallback;
  }
  return value === "true";
}

function readNumber(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
