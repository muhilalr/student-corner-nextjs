import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Calendar, FileText } from "lucide-react";
import { getArtikelDetail } from "@/lib/konten-edukasi";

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

export default async function ArtikelDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { slug, itemSlug } = resolvedParams;

  const artikel = await getArtikelDetail(slug, itemSlug);

  if (!artikel) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* Header/Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href={`/konten-edukasi/${slug}`}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#002b6a] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Kembali ke {artikel.subjekMateri.judul}
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-700">
              <FileText className="h-3.5 w-3.5" />
              Artikel
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              {formatDate(artikel.createdAt)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-6">
            {artikel.judul}
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
            {artikel.deskripsi}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
          {/* Main Article Image */}

          <div className="p-8 sm:p-12">
            <div className="prose prose-blue prose-lg max-w-none text-gray-700">
              {artikel.subJuduls.map((sub, idx) => (
                <div key={sub.id} className={idx > 0 ? "mt-12" : ""}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {sub.subJudul}
                  </h2>

                  <div className="space-y-8">
                    {sub.details.map((detail) => (
                      <div key={detail.id} className="space-y-6">
                        {detail.kontenText && (
                          <div
                            className="leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: detail.kontenText }}
                          />
                        )}

                        {detail.gambar && (
                          <figure className="my-8 overflow-hidden rounded-xl bg-gray-50">
                            <img
                              src={detail.gambar}
                              alt={`Gambar untuk ${sub.subJudul}`}
                              className="w-full h-auto object-cover rounded-xl border border-gray-100"
                            />
                          </figure>
                        )}

                        {detail.linkEmbed && (
                          <div
                            className="my-8 aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                            dangerouslySetInnerHTML={{ __html: detail.linkEmbed }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
