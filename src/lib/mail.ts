import nodemailer from "nodemailer";

/** Sends a notification email if SMTP_* + NOTIFY_EMAIL are configured; otherwise logs. Never throws. */
export async function notify(subject: string, text: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !NOTIFY_EMAIL) {
    console.log(`[notify] (email not configured)\n${subject}\n${text}`);
    return;
  }
  try {
    const t = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: Number(SMTP_PORT) === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await t.sendMail({ from: SMTP_USER ?? NOTIFY_EMAIL, to: NOTIFY_EMAIL, subject, text });
  } catch (e) {
    console.error("[notify] failed", e);
  }
}
