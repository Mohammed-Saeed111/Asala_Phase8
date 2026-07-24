import nodemailer from "nodemailer";
/**
 * mailer — إرسال بريد فعلي (Phase 8 · النقطة 2)
 * الإنتاج: SMTP من .env · التطوير: حساب Ethereal تلقائي مع رابط معاينة.
 */
let transporter = null;
const getTransporter = async () => {
  if (transporter) return transporter;
  if (process.env.SMTP_HOST) {
    transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: Number(process.env.SMTP_PORT) === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  } else {
    const test = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({ host: "smtp.ethereal.email", port: 587, secure: false, auth: { user: test.user, pass: test.pass } });
  }
  return transporter;
};
export const sendEmail = async ({ to, subject, html }) => {
  try {
    const tx = await getTransporter();
    const info = await tx.sendMail({ from: process.env.MAIL_FROM || '"أصالة هب" <no-reply@asalahub.eg>', to, subject, html });
    const preview = nodemailer.getTestMessageUrl(info);
    if (preview) console.log("📧 معاينة البريد:", preview);
    return { ok: true, preview };
  } catch (e) { console.error("❌ فشل البريد:", e.message); return { ok: false, error: e.message }; }
};
// إرسال جماعي (لمشتركي العودة من الصيانة)
export const sendBulk = async (emails, { subject, html }) => {
  let sent = 0;
  for (const to of emails) { const r = await sendEmail({ to, subject, html }); if (r.ok) sent++; }
  return sent;
};
