import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();

    if (!email || !otp) {
      return NextResponse.json({ message: "Email dan OTP wajib diisi" }, { status: 400 });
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

    if (user.otp_code !== otp) {
      return NextResponse.json({ message: "Kode OTP salah" }, { status: 400 });
    }

    if (!user.otp_expires_at || new Date() > user.otp_expires_at) {
      return NextResponse.json({ message: "Kode OTP sudah kadaluarsa" }, { status: 400 });
    }

    // Valid, update user
    await prisma.users.update({
      where: { email },
      data: {
        is_verified: true,
        otp_code: null,
        otp_expires_at: null,
      },
    });

    return NextResponse.json({ message: "Email berhasil diverifikasi" }, { status: 200 });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
