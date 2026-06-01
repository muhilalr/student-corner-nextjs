import Link from "next/link";

const calculators = [
  {
    title: "Mean, Median, Modus",
    description:
      "Alat praktis untuk menghitung mean, median, dan modus dari data Anda dengan mudah.",
    href: "/kalkulator-statistik/kalkulator-mean-median-modus",
    bgColor: "bg-yellow-400",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24">
        <line x1="8" y1="6" x2="16" y2="6" stroke="white" strokeWidth="2" />
        <text x="6" y="20" fontSize="18" fontFamily="Arial" fill="white">
          x
        </text>
      </svg>
    ),
  },
  {
    title: "Standard Deviasi",
    description:
      "Hitung standar deviasi untuk mengukur penyebaran dan variabilitas data Anda dari nilai rata-rata.",
    href: "/kalkulator-statistik/kalkulator-standar-deviasi",
    bgColor: "bg-green-400",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24">
        <text x="4" y="20" fontSize="25" fontFamily="Arial" fill="white">
          σ
        </text>
      </svg>
    ),
  },
  {
    title: "Kombinasi",
    description:
      "Alat untuk menghitung jumlah kombinasi yang mungkin dari suatu kumpulan objek tanpa mempertimbangkan urutan.",
    href: "/kalkulator-statistik/kalkulator-kombinasi",
    bgColor: "bg-purple-400",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white">
        <rect
          x="4"
          y="2"
          width="16"
          height="20"
          rx="2"
          ry="2"
          stroke="white"
          strokeWidth="2"
          fill="none"
        />
        <rect x="7" y="4" width="10" height="4" fill="white" />
        <circle cx="8" cy="10" r="1.2" fill="white" />
        <circle cx="12" cy="10" r="1.2" fill="white" />
        <circle cx="16" cy="10" r="1.2" fill="white" />
        <circle cx="8" cy="14" r="1.2" fill="white" />
        <circle cx="12" cy="14" r="1.2" fill="white" />
        <circle cx="16" cy="14" r="1.2" fill="white" />
        <circle cx="8" cy="18" r="1.2" fill="white" />
        <circle cx="12" cy="18" r="1.2" fill="white" />
        <circle cx="16" cy="18" r="1.2" fill="white" />
      </svg>
    ),
  },
];

export default function KalkulatorStatistikPage() {
  return (
    <>
      <section className="bg-utama mb-5 p-10">
        <div className="flex flex-col items-center space-y-4 ">
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Kalkulator Statistik
          </h1>
          <p className="text-center text-sm md:text-base text-white">
            Selesaikan berbagai operasi statistik, dari rata-rata hingga
            regresi. Dapatkan hasil instan untuk setiap perhitungan data Anda.
          </p>
        </div>
      </section>

      <section className="mb-10 grid grid-cols-1 gap-5 bg-[#EEF0F2] px-6 py-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-7 lg:px-20">
        {calculators.map((calculator) => (
          <Link
            key={calculator.title}
            href={calculator.href}
            className="block h-full"
          >
            <div className="flex h-full flex-col justify-between rounded-lg bg-white p-4 shadow-md transition-all duration-300 hover:shadow-lg sm:p-6">
              <div>
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg sm:h-12 sm:w-12 ${calculator.bgColor}`}
                >
                  {calculator.icon}
                </div>

                <h3 className="mb-2 text-lg font-semibold text-gray-800">
                  {calculator.title}
                </h3>

                <p className="text-justify text-sm text-gray-500">
                  {calculator.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}