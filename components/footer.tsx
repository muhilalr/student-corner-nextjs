"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

const FooterSection = () => {
  const pathname = usePathname();
  
  // Home page ends with a white background, other pages use the default #EEF0F2 background
  const isHome = pathname === "/";
  const fillClass = isHome ? "fill-white" : "fill-[#EEF0F2]";

  return (
    // <!-- Footer -->
    <footer className="relative bg-utama pt-16 pb-2">
      {/* <!-- Curve top shape --> */}
      <div className="absolute top-0 right-0 left-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          className="w-full"
        >
          <path
            d="M0,0 C480,100 960,100 1440,0 L1440,0 L0,0 Z"
            className={fillClass}
          ></path>
        </svg>
      </div>

      {/* <!-- Main footer content --> */}
      <div className="container mx-auto px-10 lg:px-20 pt-14">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between gap-8 md:gap-0">
          {/* <!-- Brand section --> */}
          <div className="flex flex-col w-full gap-7">
            <div className="w-full flex items-center justify-center md:justify-start gap-5">
              <Image src="/logo-bps.jpg" alt="" width={50} height={50} />
              <h1 className="text-lg font-bold text-white">
                BADAN PUSAT STATISTIK <br />
                PROVINSI KEP. BANGKA <br />
                BELITUNG
              </h1>
            </div>
            <div className="flex flex-col md:flex-row justify-between gap-7">
              <div>
                <p className="text-base text-center md:text-left font-semibold text-gray-300">
                  Badan Pusat Statistik Provinsi Kepulauan Bangka <br />
                  Belitung <br />
                  (BPS-Statistics Kepulauan Bangka Belitung) <br />
                  Komplek Perkantoran Terpadu Pemerintah <br />
                  Provinsi Kepulauan Bangka Belitung <br />
                  Telp: (0717) 439422 <br />
                  Mailbox: bps1900@bps.go.id <br />
                </p>
                <div className="mt-6 flex justify-center md:justify-start space-x-3">
                  <a href="https://www.facebook.com/bpsstatistics/#">
                    <Image src="/facebook.svg" alt="" width={50} height={50} />
                  </a>
                  <a href="https://www.instagram.com/bps_statistics/">
                    <Image src="/instagram.svg" alt="" width={50} height={50} />
                  </a>
                  <a href="https://x.com/bps_statistics">
                    <Image src="/twitter.svg" alt="" width={50} height={50} />
                  </a>
                  <a href="https://www.youtube.com/channel/UCn4IaaxHaaP-mAjZzrAtixA">
                    <Image src="/youtube.svg" alt="" width={50} height={50} />
                  </a>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-10">
                <div>
                  <h3 className="mb-4 font-semibold text-white">Tentang Kami</h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="https://ppid.bps.go.id/app/konten/0000/Profil-BPS.html?_gl=1*p3mr9h*_ga*NzE4NTQ5ODUuMTc0MDQ4ODA5OA..*_ga_XXTTVXWHDB*czE3NTIwMzEyMTEkbzQ3JGcxJHQxNzUyMDMxMzg2JGoyNiRsMCRoMA.."
                        className="text-base text-gray-300 hover:text-white"
                      >
                        Profil BPS
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://ppid.bps.go.id/?mfd=0000&_gl=1*13meggc*_ga*NzE4NTQ5ODUuMTc0MDQ4ODA5OA..*_ga_XXTTVXWHDB*czE3NTIwNDU4MzMkbzQ4JGcwJHQxNzUyMDQ1ODMzJGo2MCRsMCRoMA.."
                        className="text-base text-gray-300 hover:text-white"
                      >
                        PPID
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://ppid.bps.go.id/app/konten/0000/Layanan-BPS.html?_gl=1*1ma3czt*_ga*NzE4NTQ5ODUuMTc0MDQ4ODA5OA..*_ga_XXTTVXWHDB*czE3NTIwMzEyMTEkbzQ3JGcxJHQxNzUyMDMxMzg2JGoyNiRsMCRoMA..#pills-3"
                        className="text-base text-gray-300 hover:text-white"
                      >
                        Kebijakan Diseminasi
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="mb-4 font-semibold text-white">Tautan Lainnya</h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="https://www.aseanstats.org/"
                        className="text-base text-gray-300 hover:text-white"
                      >
                        ASEAN Stats
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://fmsindonesia.id/"
                        className="text-base text-gray-300 hover:text-white"
                      >
                        Forum Masyarakat Statistik
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://rb.bps.go.id/?_gl=1*uz7jwy*_ga*NzE4NTQ5ODUuMTc0MDQ4ODA5OA..*_ga_XXTTVXWHDB*czE3NTIwNDU4MzMkbzQ4JGcwJHQxNzUyMDQ1ODMzJGo2MCRsMCRoMA.."
                        className="text-base text-gray-300 hover:text-white"
                      >
                        Reformasi Birokrasi
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://spse.inaproc.id/bps"
                        className="text-base text-gray-300 hover:text-white"
                      >
                        Layanan Pengadaan Secara Elektronik
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.stis.ac.id/"
                        className="text-base text-gray-300 hover:text-white"
                      >
                        Politeknik Statistika STIS
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://pusdiklat.bps.go.id/?_gl=1*a9fkn2*_ga*NzE4NTQ5ODUuMTc0MDQ4ODA5OA..*_ga_XXTTVXWHDB*czE3NTIwNDU4MzMkbzQ4JGcxJHQxNzUyMDQ2MTY5JGo2MCRsMCRoMA.."
                        className="text-base text-gray-300 hover:text-white"
                      >
                        Pusdiklat BPS
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://jdih.web.bps.go.id/public/index.php?_gl=1*96b6fl*_ga*NzE4NTQ5ODUuMTc0MDQ4ODA5OA..*_ga_XXTTVXWHDB*czE3NTIwNDU4MzMkbzQ4JGcxJHQxNzUyMDQ2MTY5JGo2MCRsMCRoMA.."
                        className="text-base text-gray-300 hover:text-white"
                      >
                        JDIH BPS
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!-- Social media icons --> */}
          </div>
        </div>

        {/* <!-- Bottom logo and copyright --> */}
        <div className="mt-12 mb-4 flex items-center justify-center">
          <p className="text-lg font-medium text-white">
            Hak Cipta © 2023 Badan Pusat Statistik
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
