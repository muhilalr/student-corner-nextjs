"use client";

import React, { useState, useEffect } from "react";

export default function KombinasiPage() {
  const [n, setN] = useState<number>(4);
  const [r, setR] = useState<number>(2);
  const [hasil, setHasil] = useState<number>(6);
  const [formula, setFormula] = useState<string>("C(4,2) = 4! / (2! × (4-2)!)");
  const [calculation, setCalculation] = useState<string>("= 24 / (2 × 2) = 6");

  useEffect(() => {
    hitungKombinasi(n, r);
  }, [n, r]);

  const faktorial = (num: number): number => {
    if (num <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= num; i++) {
      result *= i;
    }
    return result;
  };

  const kombinasi = (numN: number, numR: number): number => {
    if (numR > numN || numR < 0 || numN < 0) return 0;
    if (numR === 0 || numR === numN) return 1;
    return faktorial(numN) / (faktorial(numR) * faktorial(numN - numR));
  };

  const hitungKombinasi = (objN: number, objR: number) => {
    if (isNaN(objN) || isNaN(objR)) {
      setHasil(0);
      setFormula("Masukkan angka yang valid!");
      setCalculation("");
      return;
    }

    if (objN < 0 || objR < 0) {
      setHasil(0);
      setFormula("Nilai tidak boleh negatif!");
      setCalculation("");
      return;
    }

    if (objR > objN) {
      setHasil(0);
      setFormula("Sampel (r) tidak boleh lebih besar dari Objek (n)!");
      setCalculation("");
      return;
    }

    const hasilKomb = kombinasi(objN, objR);
    setHasil(hasilKomb);
    setFormula(`C(${objN},${objR}) = ${objN}! / (${objR}! × (${objN}-${objR})!)`);

    const nFakt = faktorial(objN);
    const rFakt = faktorial(objR);
    const nrFakt = faktorial(objN - objR);

    if (objN <= 10) {
      setCalculation(`= ${nFakt} / (${rFakt} × ${nrFakt}) = ${hasilKomb}`);
    } else {
      setCalculation(`= ${hasilKomb}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mx-auto mb-6 max-w-6xl rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="rounded-lg bg-purple-400 p-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white">
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" stroke="white" strokeWidth="2" fill="none" />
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
          </div>
          <div>
            <h1 className="text-lg md:text-2xl font-bold text-gray-900">Kalkulator Kombinasi</h1>
            <p className="text-justify text-sm text-gray-600">
              Alat untuk menghitung jumlah kombinasi yang mungkin dari suatu kumpulan objek tanpa mempertimbangkan urutan.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Input Section */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-6 grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="objek" className="mb-2 block text-sm font-medium text-gray-700">
                  Objek (n)
                </label>
                <input
                  type="number"
                  id="objek"
                  value={n.toString()}
                  onChange={(e) => setN(parseInt(e.target.value))}
                  min="0"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="sampel" className="mb-2 block text-sm font-medium text-gray-700">
                  Sampel (r)
                </label>
                <input
                  type="number"
                  id="sampel"
                  value={r.toString()}
                  onChange={(e) => setR(parseInt(e.target.value))}
                  min="0"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-4 rounded-t-lg bg-utama p-4">
              <h2 className="text-center font-semibold tracking-wide text-white">Hasil</h2>
            </div>
            <div className="text-center">
              <h2 className="mb-4 text-lg font-semibold text-gray-700">KOMBINASI</h2>
              <div className="mb-4 text-4xl font-bold text-gray-800">{hasil}</div>
              <div className="mb-2 text-sm text-gray-600">{formula}</div>
              {calculation && <div className="text-sm text-gray-600">{calculation}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
