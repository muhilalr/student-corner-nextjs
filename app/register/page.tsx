"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    jenis_kelamin: "Laki-laki",
    no_hp: "",
    instansi: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Password dan konfirmasi password tidak cocok");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message || "Gagal mendaftar");
        setLoading(false);
        return;
      }

      // Automatically login after successful registration
      const signInRes = await signIn("credentials", {
        redirect: false,
        email: form.email,
        password: form.password,
      });

      if (signInRes?.ok) {
        router.push("/dashboard");
      } else {
        router.push("/login");
      }
    } catch (err: any) {
      setError("Terjadi kesalahan. Coba lagi.");
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  const EyeIcon = ({ show }: { show: boolean }) =>
    show ? (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500 hover:text-gray-700">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
      </svg>
    ) : (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500 hover:text-gray-700">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    );

  return (
    <div className="flex justify-center items-center min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="w-full max-w-md bg-white p-6 sm:p-8 shadow-lg rounded-xl">
        <h1 className="text-2xl sm:text-3xl font-semibold mt-2 text-center text-gray-800">Daftar Akun</h1>
        <p className="text-sm sm:text-base text-gray-600 mt-2 mb-8 text-center">
          Buat akun Anda untuk memulai pembelajaran statistik
        </p>
        
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 rounded-md p-3 mb-6 text-sm flex items-center gap-2">
            <span>⚠</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-gray-700 text-sm font-medium mb-1">
              Nama Lengkap
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-md w-full px-3 py-2 text-gray-700 focus:outline-none focus:border-utama focus:ring-1 focus:ring-utama transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-md w-full px-3 py-2 text-gray-700 focus:outline-none focus:border-utama focus:ring-1 focus:ring-utama transition-colors"
            />
          </div>

          <div>
            <label htmlFor="jenis_kelamin" className="block text-gray-700 text-sm font-medium mb-1">
              Jenis Kelamin
            </label>
            <select
              id="jenis_kelamin"
              name="jenis_kelamin"
              value={form.jenis_kelamin}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-md w-full px-3 py-2 text-gray-700 focus:outline-none focus:border-utama focus:ring-1 focus:ring-utama bg-white transition-colors"
            >
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>

          <div>
            <label htmlFor="no_hp" className="block text-gray-700 text-sm font-medium mb-1">
              No HP
            </label>
            <input
              id="no_hp"
              name="no_hp"
              type="text"
              value={form.no_hp}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-md w-full px-3 py-2 text-gray-700 focus:outline-none focus:border-utama focus:ring-1 focus:ring-utama transition-colors"
            />
          </div>

          <div>
            <label htmlFor="instansi" className="block text-gray-700 text-sm font-medium mb-1">
              Instansi (Sekolah/Universitas/Dll)
            </label>
            <input
              id="instansi"
              name="instansi"
              type="text"
              value={form.instansi}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-md w-full px-3 py-2 text-gray-700 focus:outline-none focus:border-utama focus:ring-1 focus:ring-utama transition-colors"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-md w-full px-3 py-2 pr-10 text-gray-700 focus:outline-none focus:border-utama focus:ring-1 focus:ring-utama transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <EyeIcon show={showPassword} />
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-gray-700 text-sm font-medium mb-1">
              Konfirmasi Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={form.confirmPassword}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-md w-full px-3 py-2 pr-10 text-gray-700 focus:outline-none focus:border-utama focus:ring-1 focus:ring-utama transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <EyeIcon show={showConfirmPassword} />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="py-2.5 px-4 rounded-md bg-utama font-medium tracking-widest text-xs mt-6 w-full hover:bg-utama-hover flex justify-center items-center text-white hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={loading}
          >
            {loading ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : "DAFTAR"}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-500">atau</span>
          </div>
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          onClick={handleGoogle}
          disabled={googleLoading || loading}
        >
          {googleLoading ? (
            <span className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></span>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853" />
              <path d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335" />
            </svg>
          )}
          {googleLoading ? "Mengarahkan..." : "Daftar dengan Google"}
        </button>

        <p className="text-sm sm:text-base text-center mt-6 text-gray-600">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-utama hover:underline">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
