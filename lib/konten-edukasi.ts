import { cache } from "react";
import { prisma } from "@/lib/prisma";

export type TipeKonten = "semua" | "artikel" | "video" | "infografis";
export type UrutanKonten = "terbaru" | string; // "terbaru" or a year string like "2024"

export type KontenEdukasiItem = {
  id: string;
  tipe: "artikel" | "video" | "infografis";
  judul: string;
  deskripsi: string;
  gambar: string;
  slug: string;
  fileUrl?: string;
  createdAt: Date | null;
};

export type SubjekMateriDetail = {
  id: string;
  slug: string;
  judul: string;
  deskripsi: string;
  gambar: string;
};

export type KontenEdukasiResult = {
  subjek: SubjekMateriDetail;
  items: KontenEdukasiItem[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  availableYears: number[];
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80";

const toImageSrc = (gambar: string | null | undefined): string => {
  if (!gambar) return DEFAULT_IMAGE;
  if (
    gambar.startsWith("/") ||
    gambar.startsWith("http://") ||
    gambar.startsWith("https://")
  ) {
    return gambar;
  }
  return `${process.env.NEXT_PUBLIC_LARAVEL_STORAGE_URL}/${gambar}`;
};

export const getKontenEdukasi = cache(
  async (
    slug: string,
    tipe: TipeKonten = "semua",
    urutkan: UrutanKonten = "terbaru",
    page: number = 1,
    perPage: number = 10,
  ): Promise<KontenEdukasiResult | null> => {
    // Find the subjek materi by slug
    const subjekMateri = await prisma.subjek_materis.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        judul: true,
        deskripsi: true,
        gambar: true,
      },
    });

    if (!subjekMateri) return null;

    const subjek: SubjekMateriDetail = {
      id: subjekMateri.id.toString(),
      slug: subjekMateri.slug,
      judul: subjekMateri.judul,
      deskripsi: subjekMateri.deskripsi,
      gambar: toImageSrc(subjekMateri.gambar),
    };

    // Fetch all three content types in parallel
    const [artikels, videos, infografisList] = await Promise.all([
      tipe === "semua" || tipe === "artikel"
        ? prisma.artikels.findMany({
            where: { subjek_materi_id: subjekMateri.id },
            select: {
              id: true,
              slug: true,
              judul: true,
              deskripsi: true,
              gambar: true,
              created_at: true,
            },
          })
        : Promise.resolve([]),

      tipe === "semua" || tipe === "video"
        ? prisma.video_pembelajarans.findMany({
            where: { subjek_materi_id: subjekMateri.id },
            select: {
              id: true,
              slug: true,
              judul: true,
              deskripsi: true,
              link: true,
              created_at: true,
            },
          })
        : Promise.resolve([]),

      tipe === "semua" || tipe === "infografis"
        ? prisma.infografis.findMany({
            where: { subjek_materi_id: subjekMateri.id },
            select: {
              id: true,
              judul: true,
              deskripsi: true,
              gambar: true,
              file_infografis: true,
              created_at: true,
            },
          })
        : Promise.resolve([]),
    ]);

    // Normalize into unified items
    const allItems: KontenEdukasiItem[] = [];

    for (const a of artikels) {
      allItems.push({
        id: `artikel-${a.id}`,
        tipe: "artikel",
        judul: a.judul,
        deskripsi: a.deskripsi,
        gambar: toImageSrc(a.gambar),
        slug: a.slug,
        createdAt: a.created_at,
      });
    }

    for (const v of videos) {
      // Extract YouTube thumbnail from link if possible
      let thumbnail = DEFAULT_IMAGE;
      try {
        const url = new URL(v.link);
        const videoId =
          url.searchParams.get("v") ||
          url.pathname.split("/").pop();
        if (videoId) {
          thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        }
      } catch {
        // keep default
      }

      allItems.push({
        id: `video-${v.id}`,
        tipe: "video",
        judul: v.judul,
        deskripsi: v.deskripsi,
        gambar: thumbnail,
        slug: v.slug,
        createdAt: v.created_at,
      });
    }

    for (const i of infografisList) {
      allItems.push({
        id: `infografis-${i.id}`,
        tipe: "infografis",
        judul: i.judul,
        deskripsi: i.deskripsi,
        gambar: toImageSrc(i.gambar),
        slug: i.id.toString(),
        fileUrl: toImageSrc(i.file_infografis),
        createdAt: i.created_at,
      });
    }

    // Collect available years for the year filter
    const yearsSet = new Set<number>();
    for (const item of allItems) {
      if (item.createdAt) {
        yearsSet.add(new Date(item.createdAt).getFullYear());
      }
    }
    const availableYears = Array.from(yearsSet).sort((a, b) => b - a);

    // Apply year filter if urutkan is a year string
    let filteredItems = allItems;
    if (urutkan !== "terbaru" && !isNaN(Number(urutkan))) {
      const targetYear = Number(urutkan);
      filteredItems = allItems.filter((item) => {
        if (!item.createdAt) return false;
        return new Date(item.createdAt).getFullYear() === targetYear;
      });
    }

    // Sort: newest first
    filteredItems.sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });

    // Pagination
    const totalItems = filteredItems.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
    const safePage = Math.max(1, Math.min(page, totalPages));
    const startIndex = (safePage - 1) * perPage;
    const paginatedItems = filteredItems.slice(
      startIndex,
      startIndex + perPage,
    );

    return {
      subjek,
      items: paginatedItems,
      totalItems,
      totalPages,
      currentPage: safePage,
      availableYears,
    };
  },
);

export type ArtikelDetail = {
  id: string;
  slug: string;
  judul: string;
  deskripsi: string;
  gambar: string;
  createdAt: Date | null;
  subjekMateri: SubjekMateriDetail;
  subJuduls: {
    id: string;
    subJudul: string;
    urutan: number;
    details: {
      id: string;
      kontenText: string;
      linkEmbed: string | null;
      gambar: string | null;
      urutan: number;
    }[];
  }[];
};

export const getArtikelDetail = cache(
  async (subjekSlug: string, artikelSlug: string): Promise<ArtikelDetail | null> => {
    const artikel = await prisma.artikels.findFirst({
      where: {
        slug: artikelSlug,
        subjek_materis: {
          slug: subjekSlug,
        },
      },
      include: {
        subjek_materis: true,
        sub_judul_artikels: {
          orderBy: { urutan: "asc" },
          include: {
            detail_sub_judul_artikels: {
              orderBy: { urutan: "asc" },
            },
          },
        },
      },
    });

    if (!artikel) return null;

    return {
      id: artikel.id.toString(),
      slug: artikel.slug,
      judul: artikel.judul,
      deskripsi: artikel.deskripsi,
      gambar: toImageSrc(artikel.gambar),
      createdAt: artikel.created_at,
      subjekMateri: {
        id: artikel.subjek_materis.id.toString(),
        slug: artikel.subjek_materis.slug,
        judul: artikel.subjek_materis.judul,
        deskripsi: artikel.subjek_materis.deskripsi,
        gambar: toImageSrc(artikel.subjek_materis.gambar),
      },
      subJuduls: artikel.sub_judul_artikels.map((sub) => ({
        id: sub.id.toString(),
        subJudul: sub.sub_judul,
        urutan: sub.urutan,
        details: sub.detail_sub_judul_artikels.map((detail) => ({
          id: detail.id.toString(),
          kontenText: detail.konten_text,
          linkEmbed: detail.link_embed,
          gambar: detail.gambar ? toImageSrc(detail.gambar) : null,
          urutan: detail.urutan,
        })),
      })),
    };
  }
);

export type VideoDetail = {
  id: string;
  slug: string;
  judul: string;
  deskripsi: string;
  link: string;
  embedUrl: string | null;
  createdAt: Date | null;
  subjekMateri: SubjekMateriDetail;
};

export const getVideoDetail = cache(
  async (subjekSlug: string, videoSlug: string): Promise<VideoDetail | null> => {
    const video = await prisma.video_pembelajarans.findFirst({
      where: {
        slug: videoSlug,
        subjek_materis: {
          slug: subjekSlug,
        },
      },
      include: {
        subjek_materis: true,
      },
    });

    if (!video) return null;

    let embedUrl = null;
    try {
      const url = new URL(video.link);
      const videoId = url.searchParams.get("v") || url.pathname.split("/").pop();
      if (videoId) {
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      }
    } catch {
      // keep null
    }

    return {
      id: video.id.toString(),
      slug: video.slug,
      judul: video.judul,
      deskripsi: video.deskripsi,
      link: video.link,
      embedUrl,
      createdAt: video.created_at,
      subjekMateri: {
        id: video.subjek_materis.id.toString(),
        slug: video.subjek_materis.slug,
        judul: video.subjek_materis.judul,
        deskripsi: video.subjek_materis.deskripsi,
        gambar: toImageSrc(video.subjek_materis.gambar),
      },
    };
  }
);
