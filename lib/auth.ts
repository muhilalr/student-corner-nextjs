import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { compare } from "bcryptjs";
import { prisma } from "@/lib/prisma";

async function getUserByEmail(email: string) {
  return await prisma.users.findUnique({ where: { email } });
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),

    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email dan password wajib diisi");
        }

        const user = await getUserByEmail(credentials.email);
        if (!user) throw new Error("Email tidak ditemukan");
        if (!user.password) throw new Error("Akun ini login menggunakan metode lain (misal: Google)");
        if (!user.is_verified) throw new Error("Email belum diverifikasi. Silakan cek email Anda.");

        const isValid = await compare(credentials.password, user.password);
        if (!isValid) throw new Error("Password salah");

        return {
          id: user.id.toString(),
          name: user.name,
          email: user.email,
          image: user.foto,
        };
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      // Jika login menggunakan Google
      if (account?.provider === "google") {
        if (!user.email) return false;

        const existingUser = await prisma.users.findUnique({
          where: { email: user.email },
        });

        if (!existingUser) {
          // Buat user baru jika belum terdaftar
          await prisma.users.create({
            data: {
              name: user.name || "Google User",
              email: user.email,
              foto: user.image,
              auth_provider: "google",
              provider_id: account.providerAccountId,
              is_verified: true, // Asumsikan email dari Google sudah valid
            },
          });
        } else {
          // Jika email sudah ada, link/update informasi login Google
          if (existingUser.auth_provider !== "google") {
            await prisma.users.update({
              where: { email: user.email },
              data: {
                auth_provider: "google",
                provider_id: account.providerAccountId,
                // Update foto jika sebelumnya kosong
                foto: existingUser.foto || user.image,
              },
            });
          }
        }
        return true;
      }
      // Jika login menggunakan Credentials, biarkan lolos (validasi sudah di fungsi authorize)
      return true;
    },

    async jwt({ token, user, account }) {
      // Saat pertama kali login, `account` dan `user` akan tersedia
      if (account?.provider === "google") {
        // Ambil ID dari database, karena user.id dari Google berupa string acak
        const dbUser = await prisma.users.findUnique({
          where: { email: token.email as string },
        });
        if (dbUser) {
          token.id = dbUser.id.toString();
        }
      } else if (user) {
        // Login lewat credentials, user.id sudah merupakan ID dari database
        token.id = user.id.toString();
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
};

export default NextAuth(authOptions);
