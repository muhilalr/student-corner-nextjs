"use client";

import React, { useState, useEffect } from "react";

export default function StandarDeviasiPage() {
  const [calculationType, setCalculationType] = useState<"sampel" | "populasi">("sampel");
  const [inputData, setInputData] = useState<string>("9, 11, 13, 13, 15, 16, 23");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const [result, setResult] = useState({
    standardDev: 0,
    variance: 0,
    n: 0,
    mean: 0,
    sumOfSquares: 0,
  });

  useEffect(() => {
    calculate(inputData, calculationType);
  }, [inputData, calculationType]);

  const calculate = (input: string, type: "sampel" | "populasi") => {
    setErrorMsg("");
    if (!input.trim()) {
      return;
    }

    try {
      const dataArray = input.split(",").map((item) => {
        const num = parseFloat(item.trim());
        if (isNaN(num) && item.trim() !== "") {
          throw new Error(`"${item.trim()}" bukan angka yang valid`);
        }
        return num;
      }).filter((num) => !isNaN(num));

      if (dataArray.length < 2) {
        throw new Error("Minimal 2 data diperlukan untuk menghitung standar deviasi");
      }

      const n = dataArray.length;
      const sum = dataArray.reduce((acc, val) => acc + val, 0);
      const mean = sum / n;

      const sumOfSquaredDifferences = dataArray.reduce((acc, val) => {
        return acc + Math.pow(val - mean, 2);
      }, 0);

      let variance;
      if (type === "sampel") {
        variance = sumOfSquaredDifferences / (n - 1);
      } else {
        variance = sumOfSquaredDifferences / n;
      }

      const standardDev = Math.sqrt(variance);

      setResult({
        standardDev,
        variance,
        n,
        mean,
        sumOfSquares: sumOfSquaredDifferences,
      });
    } catch (error: any) {
      setErrorMsg(error.message);
    }
  };

  const symbol = calculationType === "sampel" ? "s" : "σ";
  const countSymbol = calculationType === "sampel" ? "n" : "N";

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mx-auto mb-6 max-w-6xl rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="rounded-lg bg-green-400 p-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
              <text x="4" y="20" fontSize="25" fontFamily="Arial" fill="white">
                σ
              </text>
            </svg>
          </div>
          <div>
            <h1 className="text-lg md:text-2xl font-bold text-gray-900">Kalkulator Standar Deviasi</h1>
            <p className="text-justify text-sm text-gray-600">
              Hitung standar deviasi untuk mengukur penyebaran dan variabilitas data Anda dari nilai rata-rata.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Left Panel - Input */}
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Set Data</h2>

          <div className="mb-6">
            <textarea
              id="dataInput"
              className="h-32 w-full resize-none rounded-lg border border-gray-300 p-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="9, 11, 13, 13, 15, 16, 23"
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
            />
            <p className="mt-2 text-sm text-gray-500">Angka dipisahkan koma</p>
            {errorMsg && <p className="mt-2 text-sm text-red-500">{errorMsg}</p>}
          </div>

          <div className="mb-6">
            <h3 className="mb-3 text-lg font-medium text-gray-900">Kelompok</h3>
            <div className="flex space-x-2">
              <button
                className={`flex-1 rounded-lg border px-4 py-2 font-medium transition-colors ${
                  calculationType === "sampel"
                    ? "border-utama bg-utama text-white"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setCalculationType("sampel")}
              >
                Sampel
              </button>
              <button
                className={`flex-1 rounded-lg border px-4 py-2 font-medium transition-colors ${
                  calculationType === "populasi"
                    ? "border-utama bg-utama text-white"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setCalculationType("populasi")}
              >
                Populasi
              </button>
            </div>
          </div>
          
          <div className="mb-4 rounded-t-lg bg-utama p-4">
            <h2 className="text-center font-semibold tracking-wide text-white">Hasil</h2>
          </div>

          <div className="mx-auto max-w-md space-y-4">
            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Deviasi Standar</span>
              <span className="font-mono text-black">
                {symbol} = {result.standardDev.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Varian</span>
              <span className="font-mono text-black">
                {symbol}² = {result.variance.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Jumlah</span>
              <span className="font-mono text-black">
                {countSymbol} = {result.n}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-gray-200 py-3">
              <span className="font-medium text-black">Rata-rata</span>
              <span className="font-mono text-black">
                x̄ = {result.mean.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between py-3">
              <span className="font-medium text-black">Jumlah Kuadrat</span>
              <span className="font-mono text-black">
                SS = {result.sumOfSquares.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
