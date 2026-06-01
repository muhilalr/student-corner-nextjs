import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Calendar, PlayCircle } from "lucide-react";
import { getVideoDetail } from "@/lib/konten-edukasi";

type PageProps = {
  params: Promise<{ slug: string; itemSlug: string }>;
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

export default async function VideoDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { slug, itemSlug } = resolvedParams;

  const video = await getVideoDetail(slug, itemSlug);

  if (!video) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* Header/Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href={`/konten-edukasi/${slug}`}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#002b6a] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Kembali ke {video.subjekMateri.judul}
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-700">
              <PlayCircle className="h-3.5 w-3.5" />
              Video Pembelajaran
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              {formatDate(video.createdAt)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-6">
            {video.judul}
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
            {video.deskripsi}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 p-4 sm:p-6">
          {/* Video Player */}
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-900 shadow-inner">
            {video.embedUrl ? (
              <iframe
                src={video.embedUrl}
                title={video.judul}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-gray-400">
                <PlayCircle className="h-16 w-16 mb-4 opacity-50" />
                <p>Video tidak dapat dimuat</p>
                <a
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-blue-400 hover:text-blue-300 underline underline-offset-4"
                >
                  Buka di YouTube
                </a>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
