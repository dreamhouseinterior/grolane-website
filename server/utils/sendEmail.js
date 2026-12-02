import nodemailer from 'nodemailer';

// Never throws: safe when SMTP is not configured (local development).
export default async function sendEmail({ subject, text }) {
  if (!process.env.SMTP_HOST || !process.env.NOTIFY_EMAIL) {
    console.log('[email skipped] SMTP not configured');
    return;
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({ from: process.env.SMTP_USER, to: process.env.NOTIFY_EMAIL, subject, text });
  } catch (err) {
    console.error('[email failed]', err.message);
  }
}
