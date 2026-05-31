import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendOTP } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ message: "Email wajib diisi" }, { status: 400 });
    }

    const user = await prisma.users.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ message: "User tidak ditemukan" }, { status: 404 });
    }

    if (user.is_verified) {
      return NextResponse.json({ message: "Email sudah terverifikasi" }, { status: 400 });
    }

    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 3 * 60 * 1000); // 3 minutes

    await prisma.users.update({
      where: { email },
      data: {
        otp_code: otp,
        otp_expires_at: otpExpiresAt,
      },
    });

    try {
      await sendOTP(email, otp);
    } catch (err) {
      console.error("Failed to resend OTP email:", err);
      // Terus saja agar tidak error di UI jika env belum di set
    }

    return NextResponse.json({ message: "OTP berhasil dikirim ulang" }, { status: 200 });
  } catch (error) {
    console.error("Resend OTP Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
