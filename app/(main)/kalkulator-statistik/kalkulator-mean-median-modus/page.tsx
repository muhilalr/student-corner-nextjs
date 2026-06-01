"use client";

import { Download } from "lucide-react";
import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";

type TabType = "single" | "grouped";

export default function MeanMedianModusPage() {
  const [activeTab, setActiveTab] = useState<TabType>("single");
  const [singleInput, setSingleInput] = useState<string>(
    "10, 2, 38, 23, 38, 23, 21, 234",
  );
  const [groupedData, setGroupedData] = useState<any[]>([]);
  const [fileName, setFileName] = useState<string>("");

  const [result, setResult] = useState({
    sum: "-",
    count: "-",
    mean: "-",
    median: "-",
    mode: "-",
    max: "-",
    min: "-",
  });

  const calculateSingle = () => {
    const data = singleInput
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "")
      .map((item) => parseFloat(item))
      .filter((num) => !isNaN(num));

    if (!data.length) {
      setResult({
        sum: "-",
        count: "-",
        mean: "-",
        median: "-",
        mode: "-",
        max: "-",
        min: "-",
      });
      return;
    }

    const sum = data.reduce((a, b) => a + b, 0);
    const mean = sum / data.length;

    const sorted = [...data].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 === 0
        ? (sorted[mid - 1] + sorted[mid]) / 2
        : sorted[mid];

    const freq: Record<number, number> = {};
    data.forEach((num) => (freq[num] = (freq[num] || 0) + 1));
    const maxFreq = Math.max(...Object.values(freq));
    const mode =
      maxFreq === 1
        ? "Tidak ada"
        : Object.keys(freq)
            .filter((k) => freq[Number(k)] === maxFreq)
            .join(", ");

    setResult({
      sum: sum.toString(),
      count: data.length.toString(),
      mean: Number.isInteger(mean) ? mean.toString() : mean.toFixed(2),
      median: median.toString(),
      mode: mode,
      max: Math.max(...data).toString(),
      min: Math.min(...data).toString(),
    });
  };

  const handleGroupedExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = new Uint8Array(event.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData: any[] = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      const parsedData = jsonData
        .map((item) => {
          const interval = item["Interval"] || item["interval"];
          const freq = parseInt(item["Frekuensi"] || item["frekuensi"]);
          if (!interval || isNaN(freq)) return null;

          const [lower, upper] = interval.split("-").map(Number);
          if (isNaN(lower) || isNaN(upper)) return null;

          const midpoint = (lower + upper) / 2;
          return { lower, upper, midpoint, freq };
        })
        .filter(Boolean);

      if (parsedData.length === 0) {
        alert(
          "Data tidak valid! Pastikan format Excel memiliki kolom 'Interval' dan 'Frekuensi'.",
        );
        return;
      }

      setGroupedData(parsedData);
      // Kalkulasi dilakukan saat tombol ditekan, tidak otomatis.
    };
    reader.readAsArrayBuffer(file);
  };

  const calculateGrouped = (data: any[]) => {
    if (data.length === 0) return;

    const totalFx = data.reduce(
      (acc, item) => acc + item.midpoint * item.freq,
      0,
    );
    const totalF = data.reduce((acc, item) => acc + item.freq, 0);
    const meanGrouped = totalF === 0 ? 0 : totalFx / totalF;

    const max = Math.max(...data.map((item) => item.upper));
    const min = Math.min(...data.map((item) => item.lower));

    let cumulative = 0;
    const half = totalF / 2;
    let median = 0;
    for (let i = 0; i < data.length; i++) {
      cumulative += data[i].freq;
      if (cumulative >= half) {
        const medianClass = data[i];
        const L = medianClass.lower - 0.5;
        const f = medianClass.freq;
        const F = cumulative - medianClass.freq;
        const c = medianClass.upper - medianClass.lower + 1;
        median = L + ((half - F) / f) * c;
        break;
      }
    }

    let maxFreqValue = 0;
    let index = -1;
    data.forEach((item, i) => {
      if (item.freq > maxFreqValue) {
        maxFreqValue = item.freq;
        index = i;
      }
    });

    let mode = 0;
    if (index !== -1) {
      const L = data[index].lower - 0.5;
      const f1 = data[index].freq;
      const f0 = index > 0 ? data[index - 1].freq : 0;
      const f2 = index < data.length - 1 ? data[index + 1].freq : 0;
      const c = data[index].upper - data[index].lower + 1;
      mode = L + ((f1 - f0) / (f1 - f0 + (f1 - f2))) * c;
    }

    setResult({
      sum: totalFx.toString(),
      count: totalF.toString(),
      mean: Number.isInteger(meanGrouped)
        ? meanGrouped.toString()
        : meanGrouped.toFixed(2),
      median: Number.isInteger(median) ? median.toString() : median.toFixed(2),
      mode: Number.isInteger(mode) ? mode.toString() : mode.toFixed(2),
      max: max.toString(),
      min: min.toString(),
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mx-auto mb-6 max-w-6xl rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="rounded-lg bg-yellow-400 p-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 24 24"
            >
              <line
                x1="8"
                y1="6"
                x2="16"
                y2="6"
                stroke="white"
                strokeWidth="2"
              />
              <text x="6" y="20" fontSize="18" fontFamily="Arial" fill="white">
                x
              </text>
            </svg>
          </div>
          <div>
            <h1 className="text-lg md:text-2xl font-bold text-gray-900">
              Kalkulator Mean, Median, Modus
            </h1>
            <p className="text-justify text-sm text-gray-600">
              Alat praktis untuk menghitung mean, median, dan modus dari data
              Anda dengan mudah.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Input Section */}
        <div className="rounded-lg bg-white p-6 shadow-sm border border-gray-200">
          <div className="mb-6 flex space-x-2">
            <button
              onClick={() => setActiveTab("single")}
              className={`rounded-lg px-4 py-2 font-medium transition-colors ${
                activeTab === "single"
                  ? "bg-utama text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              Data Tunggal
            </button>
            <button
              onClick={() => setActiveTab("grouped")}
              className={`rounded-lg px-4 py-2 font-medium transition-colors ${
                activeTab === "grouped"
                  ? "bg-utama text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              Data Kelompok
            </button>
          </div>

          <h2 className="mb-4 text-lg font-semibold text-gray-800">Set Data</h2>

          {activeTab === "single" && (
            <div className="mb-4">
              <div className="mb-4">
                <textarea
                  value={singleInput}
                  onChange={(e) => setSingleInput(e.target.value)}
                  placeholder="10, 2, 38, 23, 38, 23, 21, 234"
                  className="w-full resize-none rounded-lg border border-gray-300 p-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                />
                <p className="mt-2 text-sm text-gray-500">
                  Angka dipisahkan dengan koma
                </p>
              </div>
              <button
                onClick={calculateSingle}
                className="w-full sm:w-auto bg-utama text-white px-8 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-opacity"
              >
                Hitung
              </button>
            </div>
          )}

          {activeTab === "grouped" && (
            <div className="mb-4">
              <div className="mb-4">
                <label className="mb-2 block font-medium text-gray-700">
                  Upload Data Berkelompok (
                  <span className="inline-flex items-center gap-1">
                    Unduh Template:
                    <Download size={16} />
                    <a
                      href="/dokumen/Template_Kalkulator.xlsx"
                      download
                      className="text-utama hover:underline"
                    >
                      Template
                    </a>
                  </span>
                  )
                </label>
                <input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleGroupedExcelUpload}
                  className="block w-full rounded-lg border border-gray-500 p-2 text-base text-gray-700 file:bg-utama file:text-white file:border-0 file:rounded-lg file:px-4 file:py-2 file:cursor-pointer focus:ring-2 focus:ring-blue-500"
                />
                <p className="mt-2 text-sm text-gray-500">
                  Isi interval dan frekuensi berdasarkan data anda
                </p>
                {fileName && (
                  <p className="mt-2 text-sm text-green-600 font-medium">
                    File terpilih: {fileName}
                  </p>
                )}
              </div>

              {groupedData.length > 0 && (
                <div className="mb-4">
                  <h3 className="mb-2 text-sm font-medium text-gray-700">
                    Preview Data:
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-gray-200 max-h-64 overflow-y-auto">
                    <table className="w-full text-left text-sm text-gray-500">
                      <thead className="bg-gray-50 text-xs uppercase text-gray-700 sticky top-0 shadow-sm">
                        <tr>
                          <th className="px-4 py-3 border-b border-r bg-gray-50">
                            Interval
                          </th>
                          <th className="px-4 py-3 border-b bg-gray-50">
                            Frekuensi
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {groupedData.map((row, idx) => (
                          <tr
                            key={idx}
                            className="border-b bg-white last:border-0 hover:bg-gray-50"
                          >
                            <td className="px-4 py-2 border-r">
                              {row.lower} - {row.upper}
                            </td>
                            <td className="px-4 py-2">{row.freq}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <button
                onClick={() => calculateGrouped(groupedData)}
                className="w-full sm:w-auto bg-utama text-white px-8 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-opacity"
              >
                Hitung
              </button>
            </div>
          )}

          {/* Result Section */}
          <div className="mb-4 rounded-t-lg bg-utama p-4 mt-6">
            <h2 className="text-center font-semibold tracking-wide text-white">
              Hasil
            </h2>
          </div>

          {/* Statistics Grid */}
          <div className="mx-auto max-w-md space-y-3">
            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Jumlah</span>
              <span className="font-mono text-black">{result.sum}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Banyak Data</span>
              <span className="font-mono text-black">{result.count}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Rata-rata (Mean)</span>
              <span className="font-mono text-black">{result.mean}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Median</span>
              <span className="font-mono text-black">{result.median}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Modus</span>
              <span className="font-mono text-black">{result.mode}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Terbesar</span>
              <span className="font-mono text-black">{result.max}</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="font-medium text-black">Terkecil</span>
              <span className="font-mono text-black">{result.min}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
