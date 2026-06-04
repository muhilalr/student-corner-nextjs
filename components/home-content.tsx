"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Card from "@/components/card";
import type { SubjekMateriItem } from "@/lib/subjek-materi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import {
  Calculator,
  ChartNoAxesColumnIncreasing,
  ChartPie,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HeroSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
      once: true,
    });
  }, []);

  return (
    <section className="bg-white">
      <div className="container mx-auto py-32 lg:py-12 px-4 sm:pr-6 sm:pl-16">
        <div className="flex flex-col items-center md:flex-row">
          <div
            data-aos="fade-right"
            className="mb-10 w-full text-center md:text-left md:mb-0 md:w-1/2"
          >
            <h1 className="mb-4 text-4xl lg:text-5xl font-bold text-utama">
              Tempat Asyik Untuk
              <br />
              Literasi Statistik
            </h1>
            <p className="mb-8 text-base lg:text-lg text-gray-600">
              Mari jelajahi dunia statistik dengan cara yang lebih seru dan
              menyenangkan
            </p>
          </div>

          <div data-aos="fade-left" className="relative w-full md:w-1/2">
            <div className="absolute -top-6 -right-4 h-40 w-40 sm:h-64 sm:w-64 rounded-full bg-orange-100 opacity-50"></div>
            <div className="absolute top-12 left-12 h-4 w-4 rounded-full bg-orange-200 hidden sm:block"></div>
            <div className="absolute bottom-24 left-6 h-6 w-6 rounded-full bg-orange-200 hidden sm:block"></div>
            <div className="absolute top-32 right-12 h-3 w-3 rounded-full bg-orange-200 hidden sm:block"></div>
            <div className="absolute top-6 right-6 h-8 w-8 items-center justify-center rounded-full bg-yellow-200 hidden sm:flex">
              <div className="h-6 w-6 rounded-full bg-yellow-300"></div>
            </div>

            <div className="relative z-10 flex justify-center">
              <Image
                src="/Analysis-cuate.svg"
                alt="Ilustrasi"
                width={500}
                height={500}
                className="w-96 lg:w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const KontenEdukasiSection = ({
  edukasiItems,
}: {
  edukasiItems: SubjekMateriItem[];
}) => {
  return (
    <section
      id="konten-edukasi"
      className="w-full py-12 md:py-16 overflow-hidden bg-[#16213e]"
    >
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">
          Konten Edukasi
        </h2>
        <p className="text-sm text-white/50 mx-auto max-w-xl md:text-base font-semibold">
          Eksplor dan pelajari lebih banyak berdasarkan topik yang kamu inginkan
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto px-10 sm:px-14">
        {edukasiItems.length > 0 ? (
          <>
            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                prevEl: ".edukasi-prev",
                nextEl: ".edukasi-next",
              }}
              pagination={{
                clickable: true,
                bulletClass: "edukasi-dot",
                bulletActiveClass: "edukasi-dot-active",
                el: ".edukasi-pagination",
              }}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="pb-2!"
            >
              {edukasiItems.map((item) => (
                <SwiperSlide key={item.id} className="h-auto py-2 px-10 md:px-0">
                  <Card
                    image={item.image}
                    title={item.title}
                    description={item.description}
                    href={item.href}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <button className="edukasi-prev absolute left-6 md:left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-200 active:scale-95 backdrop-blur-sm disabled:opacity-30">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="edukasi-next absolute right-6 md:right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-200 active:scale-95 backdrop-blur-sm disabled:opacity-30">
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <p className="rounded-lg border border-white/10 bg-white/5 px-4 py-8 text-center text-sm font-semibold text-white/60">
            Belum ada subjek materi yang tersedia.
          </p>
        )}
      </div>

      {edukasiItems.length > 0 && (
        <div className="edukasi-pagination flex justify-center gap-1.5 mt-6" />
      )}

      <style>{`
        .edukasi-dot {
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: rgba(255,255,255,0.3);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .edukasi-dot-active {
          width: 20px;
          background: white;
        }
        .edukasi-prev.swiper-button-disabled,
        .edukasi-next.swiper-button-disabled {
          opacity: 0.3;
          pointer-events: none;
        }
      `}</style>
    </section>
  );
};

const AlatInteraktifSection = () => {
  return (
    <section className="pt-8 md:pt-16 w-full max-w-6xl mx-auto mb-10 lg:mb-0 px-4 md:px-10">
      <h2 className="mb-2 text-center text-2xl md:text-4xl font-bold text-gray-800">
        Alat Bantu Interaktif
      </h2>
      <p className="font-semibold text-center text-base text-gray-500 mb-8 md:mb-12">
        Temukan berbagai alat bantu yang dirancang untuk mempermudah analisis
        dan pemahaman data Anda secara interaktif.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/kalkulator-statistik">
          <div className="rounded-lg bg-white p-4 md:p-6 shadow-md transition-all duration-300 hover:shadow-lg">
            <div className="mb-4 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-yellow-400">
              <Calculator color="#ffffff" strokeWidth={2.5} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-800">
              Kalkulator Statistik
            </h3>
            <p className="text-justify text-sm font-semibold text-gray-500">
              Selesaikan berbagai operasi statistik, dari rata-rata hingga
              regresi. Dapatkan hasil instan untuk setiap perhitungan data Anda.
            </p>
          </div>
        </Link>
        <Link href="/visualisasi-data">
          <div className="rounded-lg bg-white p-4 md:p-6 shadow-md transition-all duration-300 hover:shadow-lg">
            <div className="mb-4 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-green-400">
              <ChartPie color="#ffffff" strokeWidth={2.5} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-800">
              Visualisasi Data
            </h3>
            <p className="text-justify text-sm font-semibold text-gray-500">
              Konversikan data mentah menjadi grafik dan diagram yang interaktif
              untuk analisis yang lebih mudah.
            </p>
          </div>
        </Link>
        <Link href="/simulasi-statistik">
          <div className="rounded-lg bg-white p-4 md:p-6 shadow-md transition-all duration-300 hover:shadow-lg">
            <div className="mb-4 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-purple-400">
              <ChartNoAxesColumnIncreasing color="#ffffff" strokeWidth={2.5} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-800">
              Simulasi Statistik
            </h3>
            <p className="text-justify text-sm font-semibold text-gray-500">
              Buat dan jalankan simulasi statistik untuk memprediksi hasil dan
              memahami dinamika data dalam berbagai skenario.
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
};

const KuisSection = () => {
  return (
    <section className="flex mb-10 lg:min-h-screen items-center justify-center">
      <div className="flex w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-white shadow-lg md:flex-row">
        <div className="relative flex w-full items-center justify-center bg-utama p-6 md:w-1/2">
          <Image
            src="/Yes or no-amico.svg"
            alt=""
            width={384}
            height={384}
            className="w-80 lg:w-96"
          />
        </div>

        <div className="flex w-full flex-col items-center justify-center gap-5 p-8 md:w-1/2">
          <div className="flex flex-col items-center justify-center mb-4">
            <h1 className="mb-4 text-2xl md:text-3xl font-bold text-gray-800">
              Kuis dan Tantangan Untuk Kamu!
            </h1>
            <p className="text-center text-sm md:text-base font-semibold text-gray-600">
              Jelajahi konsep-konsep baru dan pertajam pemahamanmu dengan kuis
              dan tantangan yang dirancang untuk menyenangkan sekaligus
              mendidik. Temukan seberapa jauh kamu bisa melangkah!
            </p>
          </div>
          <div className="w-full flex items-center justify-center">
            <Link href="/kuis-tantangan">
              <button className="rounded-md border border-orange-500 px-6 py-3 lg:px-4 lg:py-2 text-sm font-medium text-orange-500 transition-colors duration-300 hover:bg-orange-500 hover:text-white">
                Lihat Selengkapnya
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const MagangSection = () => {
  return (
    <section className="bg-white ">
      <div className="flex pt-10 md:pt-0 flex-col md:flex-row lg:min-h-screen items-center justify-center px-4">
        <div className="flex items-center justify-center rounded-md w-full md:w-1/2">
          <Image
            src="/Analysis-pana.svg"
            alt=""
            width={512}
            height={512}
            className="w-64 md:w-80 lg:w-96 xl:w-full max-w-lg"
          />
        </div>

        <div className="flex w-full flex-col items-center md:items-start justify-center p-8 md:w-1/2">
          <div className="mb-8">
            <h1 className="mb-6 text-3xl md:text-4xl font-bold text-gray-800 text-center">
              Magang dan Riset
            </h1>
            <p className="text-center text-sm md:text-base font-semibold text-gray-600">
              Dapatkan pengalaman kerja nyata sekaligus kesempatan riset bersama
              para ahli. Melalui program ini, kamu bisa berkontribusi pada
              proyek inovatif, mengasah keterampilan profesional, serta
              berkolaborasi dalam penelitian untuk pengembangan karya ilmiah.
            </p>
          </div>
          <div className="w-full flex flex-col gap-4">
            <Link href="#">
              <button className="rounded-md w-full border border-orange-500 px-6 py-3 lg:px-4 lg:py-2 text-sm font-medium text-orange-500 transition-colors duration-300 hover:bg-orange-500 hover:text-white">
                Daftar Magang
              </button>
            </Link>
            <Link href="#">
              <button className="rounded-md w-full border border-orange-500 px-6 py-3 lg:px-4 lg:py-2 text-sm font-medium text-orange-500 transition-colors duration-300 hover:bg-orange-500 hover:text-white">
                Kolaborasi Riset Mandiri
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function HomeContent({
  edukasiItems,
}: {
  edukasiItems: SubjekMateriItem[];
}) {
  return (
    <main>
      <HeroSection />
      <KontenEdukasiSection edukasiItems={edukasiItems} />
      <AlatInteraktifSection />
      <KuisSection />
      <MagangSection />
    </main>
  );
}
