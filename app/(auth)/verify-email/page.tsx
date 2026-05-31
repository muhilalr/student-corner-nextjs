"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  
  // Timer state (3 minutes = 180 seconds)
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!email) {
      router.push("/register");
      return;
    }

    const storageKey = `otp_expiry_${email}`;
    let expiry = localStorage.getItem(storageKey);

    if (!expiry) {
      expiry = (Date.now() + 3 * 60 * 1000).toString();
      localStorage.setItem(storageKey, expiry);
    }

    const calculateTimeLeft = () => {
      const currentExpiry = localStorage.getItem(storageKey);
      if (!currentExpiry) return 0;
      const diff = Math.floor((parseInt(currentExpiry) - Date.now()) / 1000);
      return diff > 0 ? diff : 0;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [email, router]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      setError("Masukkan kode OTP");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Verifikasi gagal");
      } else {
        setSuccess("Email berhasil diverifikasi! Mengalihkan ke halaman login...");
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch (err) {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/auth/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Gagal mengirim ulang OTP");
      } else {
        setSuccess("OTP baru telah dikirim ke email Anda!");
        const newExpiry = (Date.now() + 3 * 60 * 1000).toString();
        localStorage.setItem(`otp_expiry_${email}`, newExpiry);
        setTimeLeft(180);
      }
    } catch (err) {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
          <Image src="/logo-bps.jpg" alt="Pojok Literasi Statistik" width={70} height={70} className="rounded-full" />
        </div>
        <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900">
          Verifikasi Email
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Kami telah mengirimkan 6 digit kode OTP ke <br />
          <span className="font-semibold text-gray-800">{email}</span>
        </p>
      </div>

      <div className="mt-8 mx-auto w-full max-w-xs md:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          {error && (
            <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-4 bg-green-50 border-l-4 border-green-500 p-4">
              <p className="text-sm text-green-700">{success}</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleVerify}>
            <div>
              <label htmlFor="otp" className="block text-lg text-center font-medium text-gray-700">
                Kode OTP
              </label>
              <div className="mt-4">
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="appearance-none block w-full px-3 py-3 text-center tracking-[0.5em] text-2xl font-semibold border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-second focus:border-second sm:text-lg"
                  placeholder="------"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading || timeLeft <= 0}
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-second hover:bg-second-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-second disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {loading ? "Memverifikasi..." : "Verifikasi"}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            {timeLeft > 0 ? (
              <p className="text-sm text-gray-500">
                Waktu tersisa: <span className="font-semibold text-gray-700">{formatTime(timeLeft)}</span>
              </p>
            ) : (
              <p className="text-sm text-red-500">Kode OTP kadaluarsa.</p>
            )}

            <div className="mt-4">
              <button
                onClick={handleResend}
                disabled={timeLeft > 0 || resending}
                className="text-sm font-medium text-second hover:text-second-hover disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                {resending ? "Mengirim..." : "Kirim Ulang Kode OTP"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Memuat...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
