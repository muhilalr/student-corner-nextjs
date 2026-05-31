import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";
import { sendOTP } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, jenis_kelamin, no_hp, instansi } = body;

    if (!name || !email || !password || !jenis_kelamin || !no_hp || !instansi) {
      return NextResponse.json(
        { message: "Semua field harus diisi" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.users.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email sudah terdaftar" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 10);

    // Create user slug from name
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 3 * 60 * 1000); // 3 minutes

    // Sesuaikan nilai enum untuk Prisma
    const prismaJenisKelamin = jenis_kelamin === "Laki-laki" ? "Laki_laki" : jenis_kelamin;

    const user = await prisma.users.create({
      data: {
        name,
        email,
        password: hashedPassword,
        jenis_kelamin: prismaJenisKelamin,
        no_hp,
        instansi,
        slug,
        is_verified: false,
        otp_code: otp,
        otp_expires_at: otpExpiresAt,
      },
    });

    // Send email
    try {
      await sendOTP(email, otp);
    } catch (err) {
      console.error("Failed to send OTP email:", err);
    }

    return NextResponse.json(
      { message: "Registrasi berhasil. Silakan cek email Anda untuk kode OTP.", email: user.email },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
