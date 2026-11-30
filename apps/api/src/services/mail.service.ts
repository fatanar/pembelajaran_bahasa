import nodemailer, { Transporter } from 'nodemailer';
import config from '../config';

export class MailService {
  private static transporter: Transporter | null = null;

  private static getTransporter(): Transporter | null {
    if (!config.smtp.user || !config.smtp.pass) {
      return null;
    }

    if (!this.transporter) {
      this.transporter = nodemailer.createTransport({
        host: config.smtp.host,
        port: config.smtp.port,
        secure: config.smtp.secure,
        auth: {
          user: config.smtp.user,
          pass: config.smtp.pass,
        },
      });
    }

    return this.transporter;
  }

  static async sendPasswordResetEmail(
    to: string,
    resetUrl: string,
    userName?: string
  ): Promise<{ sent: boolean; simulated: boolean }> {
    const transporter = this.getTransporter();

    const subject = 'Atur Ulang Kata Sandi Akun Nihongo Note 🌸';
    const recipientName = userName || 'Siswa Nihongo Note';

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; }
    .container { max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 2px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
    .header { background: #58cc02; padding: 32px 24px; text-align: center; color: #ffffff; }
    .header h1 { margin: 0; font-size: 24px; font-weight: 900; letter-spacing: -0.5px; }
    .content { padding: 32px 24px; color: #334155; line-height: 1.6; }
    .greeting { font-size: 18px; font-weight: 700; margin-bottom: 16px; color: #0f172a; }
    .btn-container { text-align: center; margin: 32px 0; }
    .btn { background-color: #58cc02; color: #ffffff !important; padding: 14px 32px; font-size: 16px; font-weight: 800; text-decoration: none; border-radius: 14px; display: inline-block; box-shadow: 0 4px 0 #46a302; }
    .btn:hover { background-color: #46a302; }
    .footer { padding: 20px 24px; background: #f1f5f9; font-size: 12px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0; }
    .note { font-size: 13px; color: #64748b; background: #f8fafc; border-left: 4px solid #58cc02; padding: 12px 16px; margin: 20px 0; border-radius: 4px; }
    .link-fallback { word-break: break-all; font-size: 12px; color: #2563eb; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div style="font-size: 40px; margin-bottom: 8px;">🇯🇵</div>
      <h1>Nihongo Note</h1>
    </div>
    <div class="content">
      <div class="greeting">Konnichiwa, ${recipientName}! 👋</div>
      <p>
        Kami menerima permintaan untuk mengatur ulang kata sandi akun <strong>Nihongo Note</strong> Anda.
        Jika ini Anda, silakan klik tombol di bawah untuk memasukkan kata sandi baru:
      </p>
      
      <div class="btn-container">
        <a href="${resetUrl}" class="btn">Ganti Kata Sandi Baru</a>
      </div>

      <div class="note">
        ⏰ <strong>Perhatian:</strong> Tautan pemulihan ini hanya berlaku selama <strong>1 jam</strong> demi keamanan akun Anda.
      </div>

      <p style="font-size: 13px; color: #64748b;">
        Jika tombol di atas tidak dapat diklik, salin dan tempelkan tautan berikut ke browser Anda:
      </p>
      <p class="link-fallback">
        <a href="${resetUrl}">${resetUrl}</a>
      </p>

      <p style="font-size: 13px; color: #94a3b8; margin-top: 24px;">
        Jika Anda tidak merasa meminta reset kata sandi, abaikan email ini dengan aman. Kata sandi Anda tidak akan berubah.
      </p>
    </div>
    <div class="footer">
      © ${new Date().getFullYear()} Nihongo Note — Platform Pembelajaran & Catatan Bahasa Jepang
    </div>
  </div>
</body>
</html>
    `;

    const textContent = `Konnichiwa, ${recipientName}!

Kami menerima permintaan untuk mengatur ulang kata sandi akun Nihongo Note Anda.
Buka tautan berikut untuk mengganti kata sandi baru (berlaku selama 1 jam):
${resetUrl}

Jika Anda tidak meminta pengaturan ulang kata sandi, abaikan pesan ini.`;

    if (!transporter) {
      console.log('----------------------------------------------------');
      console.log('[MAIL SERVICE - SIMULATED]');
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Reset URL: ${resetUrl}`);
      console.log('Tip: Tambahkan SMTP_USER dan SMTP_PASS di .env untuk mengirim email Gmail asli.');
      console.log('----------------------------------------------------');
      return { sent: true, simulated: true };
    }

    try {
      await transporter.sendMail({
        from: config.smtp.from,
        to,
        subject,
        text: textContent,
        html: htmlContent,
      });
      console.log(`[MAIL SERVICE] Email reset password berhasil dikirim ke: ${to}`);
      return { sent: true, simulated: false };
    } catch (err: any) {
      console.error('[MAIL SERVICE ERROR] Gagal mengirim email via SMTP:', err.message);
      // Even if SMTP fails, return simulated fallback so dev flow is not blocked
      return { sent: false, simulated: false };
    }
  }
}
