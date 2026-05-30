import { cache } from "react";

import { prisma } from "@/lib/prisma";

export type SubjekMateriItem = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
};

const DEFAULT_SUBJEK_IMAGE =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80";

const toImageSrc = (gambar: string | null | undefined) => {
  if (!gambar) {
    return DEFAULT_SUBJEK_IMAGE;
  }

  if (
    gambar.startsWith("/") ||
    gambar.startsWith("http://") ||
    gambar.startsWith("https://")
  ) {
    return gambar;
  }

  return `${process.env.NEXT_PUBLIC_LARAVEL_STORAGE_URL}/${gambar}`;
};

export const getSubjekMateriItems = cache(
  async (): Promise<SubjekMateriItem[]> => {
    const subjekMateris = await prisma.subjek_materis.findMany({
      select: {
        id: true,
        slug: true,
        judul: true,
        deskripsi: true,
        gambar: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    return subjekMateris.map((item) => ({
      id: item.id.toString(),
      slug: item.slug,
      title: item.judul,
      description: item.deskripsi,
      image: toImageSrc(item.gambar),
      href: `/konten-edukasi/${item.slug}`,
    }));
  },
);
