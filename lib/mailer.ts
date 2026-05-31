import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "465"),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendOTP = async (email: string, otp: string) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP credentials not set. OTP generated:", otp);
    return; // Fallback so app doesn't crash during dev without SMTP
  }
  
  const mailOptions = {
    from: `"Pojok Literasi Statistik" <${process.env.SMTP_USER}>`,
    to: email,
    subject: "Kode Verifikasi (OTP) - Pojok Literasi Statistik",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
        <h2 style="color: #333; text-align: center;">Verifikasi Email Anda</h2>
        <p style="font-size: 16px; color: #555;">Gunakan kode OTP berikut untuk memverifikasi alamat email Anda. Kode ini hanya berlaku selama <strong>3 menit</strong>.</p>
        <div style="text-align: center; margin: 20px 0;">
          <span style="display: inline-block; padding: 10px 20px; font-size: 24px; font-weight: bold; color: #fff; background-color: #007bff; border-radius: 5px; letter-spacing: 5px;">${otp}</span>
        </div>
        <p style="font-size: 14px; color: #777;">Jika Anda tidak mendaftar di Pojok Literasi Statistik, abaikan email ini.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};
