"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  PlayCircle,
  Image as ImageIcon,
  SlidersHorizontal,
  Calendar,
  Search,
} from "lucide-react";
import type {
  KontenEdukasiItem,
  TipeKonten,
} from "@/lib/konten-edukasi";

type KontenEdukasiListProps = {
  items: KontenEdukasiItem[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  currentTipe: TipeKonten;
  currentUrutkan: string;
  availableYears: number[];
  slug: string;
};

const TIPE_OPTIONS: { value: TipeKonten; label: string }[] = [
  { value: "semua", label: "Semua Tipe" },
  { value: "artikel", label: "Artikel" },
  { value: "video", label: "Video" },
  { value: "infografis", label: "Infografis" },
];

const tipeBadge: Record<
  KontenEdukasiItem["tipe"],
  { bg: string; text: string; icon: typeof FileText }
> = {
  artikel: { bg: "bg-blue-100", text: "text-blue-700", icon: FileText },
  video: { bg: "bg-red-100", text: "text-red-700", icon: PlayCircle },
  infografis: { bg: "bg-emerald-100", text: "text-emerald-700", icon: ImageIcon },
};

const formatDate = (date: Date | string | null): string => {
  if (!date) return "-";
  const d = new Date(date);
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export default function KontenEdukasiList({
  items,
  totalItems,
  totalPages,
  currentPage,
  currentTipe,
  currentUrutkan,
  availableYears,
  slug,
}: KontenEdukasiListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }
      return params.toString();
    },
    [searchParams],
  );

  const handleFilterChange = (key: string, value: string) => {
    const qs = createQueryString({ [key]: value, page: "1" });
    router.push(`${pathname}?${qs}`);
  };

  const handlePageChange = (page: number) => {
    const qs = createQueryString({ page: page.toString() });
    router.push(`${pathname}?${qs}`);
  };

  // Generate page numbers to display
  const getPageNumbers = (): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) pages.push("...");

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < totalPages - 2) pages.push("...");

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 font-semibold text-gray-800 flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#002b6a]" />
            Filter Konten
          </h3>
          
          <div className="space-y-4">
            {/* Tipe Konten Filter */}
            <div>
              <label htmlFor="filter-tipe" className="mb-1.5 block text-xs font-medium text-gray-500">
                Jenis Konten
              </label>
              <div className="relative">
                <select
                  id="filter-tipe"
                  value={currentTipe}
                  onChange={(e) => handleFilterChange("tipe", e.target.value)}
                  className="h-10 w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-sm font-medium text-gray-700 transition-colors hover:border-gray-300 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  {TIPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronRight className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-gray-400" />
              </div>
            </div>

            {/* Urutan Filter */}
            <div>
              <label htmlFor="filter-urutkan" className="mb-1.5 block text-xs font-medium text-gray-500">
                Urutkan Berdasarkan
              </label>
              <div className="relative">
                <select
                  id="filter-urutkan"
                  value={currentUrutkan}
                  onChange={(e) => handleFilterChange("urutkan", e.target.value)}
                  className="h-10 w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-sm font-medium text-gray-700 transition-colors hover:border-gray-300 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  <option value="terbaru">Terbaru</option>
                  {availableYears.map((year) => (
                    <option key={year} value={year.toString()}>
                      Tahun {year}
                    </option>
                  ))}
                </select>
                <ChevronRight className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-500">
            Menampilkan <span className="text-gray-800">{items.length}</span> dari <span className="text-gray-800">{totalItems}</span> konten
          </p>
        </div>

        {/* Content List */}
        {items.length > 0 ? (
          <div className="flex flex-col gap-4">
            {items.map((item) => {
              const badge = tipeBadge[item.tipe];
              const BadgeIcon = badge.icon;
              
              let href = "";
              let isExternal = false;
              if (item.tipe === "artikel") {
                href = `/konten-edukasi/${slug}/artikel/${item.slug}`;
              } else if (item.tipe === "video") {
                href = `/konten-edukasi/${slug}/video/${item.slug}`;
              } else {
                href = item.fileUrl || item.gambar;
                isExternal = true;
              }

              const CardContent = (
                <article
                  className="group flex flex-col sm:flex-row overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md"
                >
                  {/* Thumbnail */}
                  <div className="relative w-full sm:w-56 md:w-64 shrink-0 aspect-video overflow-hidden bg-gray-100">
                    <img
                      src={item.gambar}
                      alt={item.judul}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Badge overlay */}
                    <div className="absolute left-3 top-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${badge.bg} ${badge.text}`}
                      >
                        <BadgeIcon className="h-3 w-3" />
                        {item.tipe === "artikel"
                          ? "Artikel"
                          : item.tipe === "video"
                            ? "Video"
                            : "Infografis"}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-800 transition-colors group-hover:text-[#002b6a]">
                      {item.judul}
                    </h3>

                    <p className="mb-4 line-clamp-2 sm:line-clamp-3 text-sm leading-relaxed text-gray-500">
                      {item.deskripsi}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                      <time className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(item.createdAt)}
                      </time>
                      
                      <span className="text-sm font-semibold text-blue-600 opacity-0 transition-opacity group-hover:opacity-100 flex items-center gap-1">
                        Lihat <ChevronRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </article>
              );

              if (isExternal) {
                return (
                  <a key={item.id} href={href} target="_blank" rel="noopener noreferrer" className="block outline-none">
                    {CardContent}
                  </a>
                );
              }
              
              return (
                <Link key={item.id} href={href} className="block outline-none">
                  {CardContent}
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-white px-6 py-16 shadow-sm">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-50">
              <Search className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="mb-1 text-base font-semibold text-gray-700">
              Tidak ada konten ditemukan
            </h3>
            <p className="text-sm text-gray-500">
              Coba ubah filter atau pilih kategori lain.
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-8 flex items-center justify-center gap-1"
          >
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 transition-all hover:bg-gray-50 hover:border-gray-300 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {getPageNumbers().map((p, idx) =>
              p === "..." ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="flex h-9 w-9 items-center justify-center text-sm text-gray-400"
                >
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  onClick={() => handlePageChange(p as number)}
                  className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-medium transition-all ${
                    currentPage === p
                      ? "border border-[#002b6a] bg-[#002b6a] text-white shadow-sm"
                      : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                  }`}
                  aria-current={currentPage === p ? "page" : undefined}
                >
                  {p}
                </button>
              ),
            )}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 transition-all hover:bg-gray-50 hover:border-gray-300 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
