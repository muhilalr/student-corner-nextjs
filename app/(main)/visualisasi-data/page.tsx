import Link from "next/link";

const calculators = [
  {
    title: "Histogram",
    description:
      "Ubah data numerik Anda menjadi histogram untuk melihat distribusi frekuensi dan pola data secara visual.",
    href: "/visualisasi-data/histogram",
    bgColor: "bg-yellow-400",
    icon: (
      <svg width="35" height="35" viewBox="0 0 100 100" fill="white" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="60" width="15" height="30" rx="2" fill="white" />
            <rect x="35" y="40" width="15" height="50" rx="2" fill="white" />
            <rect x="60" y="20" width="15" height="70" rx="2" fill="white" />
          </svg>
    ),
  },
  {
    title: "Scatter Plot",
    description:
      "Buat scatter plot untuk memvisualisasikan hubungan dan korelasi antara dua set data numerik.",
    href: "/visualisasi-data/scatter-plot",
    bgColor: "bg-purple-400",
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" fill="none" />
            <circle cx="12" cy="52" r="4" fill="white" />
            <circle cx="20" cy="34" r="3" fill="white" />
            <circle cx="32" cy="44" r="5" fill="white" />
            <circle cx="44" cy="24" r="4" fill="white" />
            <circle cx="52" cy="12" r="3" fill="white" />
            <circle cx="36" cy="16" r="2" fill="white" />
          </svg>
    ),
  },
  {
    title: "Pie Chart",
    description:
      "Buat pie chart untuk memvisualisasikan komposisi data Anda, menunjukkan proporsi masing-masing kategori dari total.",
    href: "/visualisasi-data/pie-chart",
    bgColor: "bg-red-400",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
            style={{ fill: "rgba(255, 255, 255, 1)" }}>
            <path
              d="M13 2.051V11h8.949c-.47-4.717-4.232-8.479-8.949-8.949zm4.969 17.953c2.189-1.637 3.694-4.14 3.98-7.004h-8.183l4.203 7.004z">
            </path>
            <path
              d="M11 12V2.051C5.954 2.555 2 6.824 2 12c0 5.514 4.486 10 10 10a9.93 9.93 0 0 0 4.255-.964s-5.253-8.915-5.254-9.031A.02.02 0 0 0 11 12z">
            </path>
          </svg>
    ),
  },
  {
    title: "Line Chart",
    description:
      "Buat line chart untuk memvisualisasikan tren data Anda dari waktu ke waktu, menunjukkan pergerakan, naik-turun, atau pola perubahan secara kronologis.",
    href: "/visualisasi-data/line-chart",
    bgColor: "bg-sky-400",
    icon: (
      <svg className="mx-auto text-white h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 17l6-6 4 4 8-8" />
            </svg>
    ),
  },
  {
    title: "Box Plot",
    description:
      "Buat box plot untuk memvisualisasikan distribusi dan persebaran data Anda, menunjukkan nilai minimum, kuartil, median, serta mendeteksi adanya pencilan (outlier).",
    href: "/visualisasi-data/box-plot",
    bgColor: "bg-orange-400",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
        style={{ fill: "none" }}>
        <path d="M3 21H21" stroke="rgba(255, 255, 255, 1)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M3 3V21" stroke="rgba(255, 255, 255, 1)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="8" y1="18" x2="16" y2="18" stroke="rgba(255, 255, 255, 1)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="18" x2="12" y2="14" stroke="rgba(255, 255, 255, 1)" strokeWidth="1.5" strokeDasharray="2,2" />
        <rect x="7" y="8" width="10" height="6" rx="1" fill="rgba(255, 255, 255, 0.2)" stroke="rgba(255, 255, 255, 1)" strokeWidth="1.5" />
        <line x1="7" y1="11" x2="17" y2="11" stroke="rgba(255, 255, 255, 1)" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="8" x2="12" y2="5" stroke="rgba(255, 255, 255, 1)" strokeWidth="1.5" strokeDasharray="2,2" />
        <line x1="8" y1="5" x2="16" y2="5" stroke="rgba(255, 255, 255, 1)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="2.5" r="1" fill="rgba(255, 255, 255, 1)" />
      </svg>
    ),
  },
];

export default function VisualisasiDataPage() {
  return (
    <>
      <section className="bg-utama mb-5 p-10">
        <div className="flex flex-col items-center space-y-4 ">
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Visualisasi Data
          </h1>
          <p className="text-center text-sm md:text-base text-white">
            Konversikan data mentah menjadi grafik dan diagram yang interaktif untuk analisis yang lebih mudah.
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