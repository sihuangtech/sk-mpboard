import nodemailer from "nodemailer";

type SendEmailInput = {
  to: string;
  subject: string;
  text: string;
  html: string;
};

export async function sendEmail(input: SendEmailInput) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM;

  if (!host || !user || !pass || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[email:dev] To: ${input.to}`);
      console.info(`[email:dev] Subject: ${input.subject}`);
      console.info(input.text);
      return;
    }

    throw new Error("SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and SMTP_FROM.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  await transporter.sendMail({
    from,
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html,
  });
}

export async function sendVerificationOtpEmail({
  email,
  otp,
  type,
}: {
  email: string;
  otp: string;
  type: "sign-in" | "email-verification" | "forget-password" | "change-email";
}) {
  const title = getOtpTitle(type);

  await sendEmail({
    to: email,
    subject: `${title} - MpBoard`,
    text: `你的 MpBoard 验证码是 ${otp}，5 分钟内有效。若非本人操作，请忽略此邮件。`,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
        <h2 style="margin:0 0 12px">MpBoard ${title}</h2>
        <p>你的验证码是：</p>
        <div style="font-size:28px;font-weight:700;letter-spacing:4px;margin:16px 0">${otp}</div>
        <p style="color:#475569">验证码 5 分钟内有效。若非本人操作，请忽略此邮件。</p>
      </div>
    `,
  });
}

function getOtpTitle(type: "sign-in" | "email-verification" | "forget-password" | "change-email") {
  switch (type) {
    case "sign-in":
      return "登录验证";
    case "forget-password":
      return "重置密码验证";
    case "change-email":
      return "邮箱变更验证";
    case "email-verification":
    default:
      return "邮箱验证";
  }
}
