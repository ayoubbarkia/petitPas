import "server-only";
import nodemailer from "nodemailer";

type Locale = "fr" | "ar";

const COPY = {
  fr: {
    brand: "Petit Pas",
    subject: "Réinitialisez votre mot de passe — Petit Pas",
    hello: (n: string) => `Bonjour ${n},`,
    body: "Vous avez demandé à réinitialiser votre mot de passe. Saisissez ce code dans le formulaire de réinitialisation. Il est valable 10 minutes.",
    codeLabel: "Votre code de vérification",
    ignore: "Si vous n'êtes pas à l'origine de cette demande, ignorez simplement cet e-mail : votre mot de passe ne changera pas.",
  },
  ar: {
    brand: "خطوة صغيرة",
    subject: "إعادة تعيين كلمة المرور — خطوة صغيرة",
    hello: (n: string) => `مرحبًا ${n}،`,
    body: "لقد طلبتِ إعادة تعيين كلمة المرور. أدخلي هذا الرمز في نموذج إعادة التعيين. الرمز صالح لمدة 10 دقائق.",
    codeLabel: "رمز التحقق الخاص بك",
    ignore: "إذا لم تطلبي ذلك، تجاهلي هذه الرسالة وستبقى كلمة مرورك كما هي.",
  },
} as const;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const VACCINE_REMINDER_COPY = {
  fr: {
    subject: (name: string) => `Rappel vaccination pour ${name} — Petit Pas`,
    heading: "Un rendez-vous vaccinal approche",
    body: (name: string, date: string, time: string, hoursBefore: number) =>
      `Le rendez-vous vaccinal de ${name} est prévu le ${date} à ${time} (heure de Tunisie), dans ${hoursBefore} heures.`,
    notice: "Vérifie les informations communiquées par le centre de santé. Ce rappel ne remplace pas l’avis d’un professionnel.",
  },
  ar: {
    subject: (name: string) => `تذكير بتلقيح ${name} — Petit Pas`,
    heading: "اقترب موعد التلقيح",
    body: (name: string, date: string, time: string, hoursBefore: number) =>
      `موعد تلقيح ${name} محدد في ${date} على الساعة ${time} بتوقيت تونس، بعد ${hoursBefore} ساعة.`,
    notice: "تحققي من المعلومات التي قدمها المركز الصحي. هذا التذكير لا يعوض استشارة المختص.",
  },
} as const;

export async function sendVaccineReminderEmail({
  to,
  name,
  date,
  time,
  hoursBefore,
  vaccines,
  locale,
}: {
  to: string;
  name: string;
  date: string;
  time: string;
  hoursBefore: number;
  vaccines: string[];
  locale: Locale;
}) {
  const c = VACCINE_REMINDER_COPY[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const align = locale === "ar" ? "right" : "left";
  const safeName = name.replace(/[\r\n]+/g, " ").trim().slice(0, 120);
  const host = process.env.SMTP_HOST;
  if (!host) throw new Error("SMTP_HOST is not configured");

  const vaccineList = vaccines.map((vaccine) => `• ${vaccine}`).join("\n");
  const text = `${c.heading}\n\n${c.body(safeName, date, time, hoursBefore)}\n\n${vaccineList}\n\n${c.notice}`;
  const html = `<!doctype html>
<html lang="${locale}" dir="${dir}">
<body style="margin:0;padding:24px;background:#eefaf8;font-family:Arial,'Segoe UI',Tahoma,sans-serif;color:#393b46;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:24px;padding:32px;text-align:${align};">
      <tr><td style="font-size:22px;font-weight:700;color:#1f6f6f;padding-bottom:16px;">${esc(c.heading)}</td></tr>
      <tr><td style="font-size:16px;line-height:1.7;padding-bottom:16px;">${esc(c.body(safeName, date, time, hoursBefore))}</td></tr>
      <tr><td style="font-size:15px;line-height:1.8;padding:12px 0 20px;">${vaccines.map((vaccine) => `<div>• ${esc(vaccine)}</div>`).join("")}</td></tr>
      <tr><td style="font-size:13px;line-height:1.7;color:#6f8582;border-top:1px solid #e6f5f2;padding-top:16px;">${esc(c.notice)}</td></tr>
    </table>
  </td></tr></table>
</body></html>`;

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
    to,
    subject: c.subject(safeName),
    text,
    html,
  });
}

export async function sendResetEmail({ to, name, code, locale }: { to: string; name: string; code: string; locale: Locale }) {
  const c = COPY[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const align = locale === "ar" ? "right" : "left";

  const text = `${c.hello(name)}\n\n${c.body}\n\n${c.codeLabel}: ${code}\n\n${c.ignore}`;
  const html = `<!doctype html>
<html lang="${locale}" dir="${dir}">
<body style="margin:0;padding:24px;background:#eefaf8;font-family:Arial,'Segoe UI',Tahoma,sans-serif;color:#393b46;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:24px;padding:32px;text-align:${align};">
      <tr><td style="font-size:24px;font-weight:700;color:#1f6f6f;padding-bottom:16px;">${esc(c.brand)}</td></tr>
      <tr><td style="font-size:16px;line-height:1.7;padding-bottom:8px;">${esc(c.hello(name))}</td></tr>
      <tr><td style="font-size:16px;line-height:1.7;padding-bottom:24px;">${esc(c.body)}</td></tr>
      <tr><td align="center" style="padding:0 0 24px;">
        <div style="display:inline-block;background:#e6f5f2;color:#1f6f6f;font-family:monospace;font-size:32px;font-weight:700;letter-spacing:10px;padding:16px 24px;border-radius:16px;">${esc(code)}</div>
      </td></tr>
      <tr><td style="font-size:14px;line-height:1.6;color:#6f8582;padding-bottom:24px;text-align:center;">${esc(c.codeLabel)}</td></tr>
      <tr><td style="font-size:14px;line-height:1.6;color:#6f8582;padding-bottom:12px;">${esc(c.ignore)}</td></tr>
    </table>
  </td></tr></table>
</body></html>`;

  const host = process.env.SMTP_HOST;
  if (!host) {
    // Développement : aucun SMTP configuré → le code s'affiche dans le terminal.
    console.log(`\n[mail:dev] SMTP non configuré. Code de réinitialisation pour ${to} :\n${code}\n`);
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true", // true pour le port 465
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
    to,
    subject: c.subject,
    text,
    html,
  });
}
