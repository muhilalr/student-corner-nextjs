import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  getKontenEdukasi,
  type TipeKonten,
} from "@/lib/konten-edukasi";
import KontenEdukasiList from "@/components/konten-edukasi-list";
import { ChevronRight, Home } from "lucide-react";

export default async function KontenEdukasiPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await connection();

  const { slug } = await params;
  const sp = await searchParams;

  const tipe = (typeof sp.tipe === "string" ? sp.tipe : "semua") as TipeKonten;
  const urutkan = typeof sp.urutkan === "string" ? sp.urutkan : "terbaru";
  const page = typeof sp.page === "string" ? Math.max(1, parseInt(sp.page, 10) || 1) : 1;

  const result = await getKontenEdukasi(slug, tipe, urutkan, page);

  if (!result) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#EEF0F2]">
      {/* Header */}
      <div className="bg-utama">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-sm"
          >
            <Link
              href="/"
              className="flex items-center gap-1 text-white/60 transition-colors hover:text-white"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/30" />
            <Link
              href="/#konten-edukasi"
              className="text-white/60 transition-colors hover:text-white"
            >
              Konten Edukasi
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/30" />
            <span className="font-medium text-white">
              {result.subjek.judul}
            </span>
          </nav>

          <h1 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            {result.subjek.judul}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {result.subjek.deskripsi}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#002b6a]" />
            </div>
          }
        >
          <KontenEdukasiList
            items={result.items}
            totalItems={result.totalItems}
            totalPages={result.totalPages}
            currentPage={result.currentPage}
            currentTipe={tipe}
            currentUrutkan={urutkan}
            availableYears={result.availableYears}
            slug={slug}
          />
        </Suspense>
      </div>
    </main>
  );
}
