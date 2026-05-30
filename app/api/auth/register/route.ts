import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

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

    const user = await prisma.users.create({
      data: {
        name,
        email,
        password: hashedPassword,
        jenis_kelamin,
        no_hp,
        instansi,
        slug,
        is_verified: true,
      },
    });

    return NextResponse.json(
      { message: "User registered successfully", user: { id: user.id.toString(), email: user.email } },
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
