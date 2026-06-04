"use client";

import React, { useState, useRef } from "react";
import dynamic from "next/dynamic";
import * as XLSX from "xlsx";
import { UploadCloud, X, Inbox, Download } from "lucide-react";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function ScatterPlotPage() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [numericColumns, setNumericColumns] = useState<string[]>([]);
  
  const [xColumn, setXColumn] = useState<string>("");
  const [yColumn, setYColumn] = useState<string>("");
  
  const [chartData, setChartData] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (message: string, type: "success" | "error" = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const bstr = event.target?.result;
        const workbook = XLSX.read(bstr, { type: "binary" });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

        if (jsonData.length === 0) {
          showToast("File tidak berisi data atau kosong.");
          return;
        }

        const cols = Object.keys(jsonData[0] as object);
        const numCols: string[] = [];

        cols.forEach((col) => {
          let isNum = true;
          for (let i = 0; i < Math.min(jsonData.length, 10); i++) {
            const val = (jsonData[i] as any)[col];
            if (val !== "" && val !== null && isNaN(Number(val))) {
              isNum = false;
              break;
            }
          }
          if (isNum) numCols.push(col);
        });

        setData(jsonData);
        setColumns(cols);
        setNumericColumns(numCols);
        setChartData(null);
      } catch (error) {
        showToast("Error membaca file. Pastikan formatnya CSV atau Excel yang valid.");
        console.error(error);
      }
    };
    reader.readAsBinaryString(uploadedFile);
  };

  const generateScatterPlot = () => {
    if (!xColumn || !yColumn || data.length === 0) {
      showToast("Pilih kolom X dan Y terlebih dahulu");
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      try {
        const points = data
          .map((d) => {
            const x = parseFloat(d[xColumn]);
            const y = parseFloat(d[yColumn]);
            return { x, y };
          })
          .filter((p) => !isNaN(p.x) && !isNaN(p.y));

        if (points.length === 0) {
          showToast("Kolom yang dipilih tidak memiliki pasangan data numerik valid.");
          setIsGenerating(false);
          return;
        }

        setChartData({
          series: [
            {
              name: "Data",
              data: points,
            },
          ],
          xLabel: xColumn,
          yLabel: yColumn,
        });
      } catch (error) {
        showToast("Error saat membuat scatter plot.");
        console.error(error);
      } finally {
        setIsGenerating(false);
      }
    }, 500);
  };

  const chartOptions: any = chartData
    ? {
        chart: {
          type: "scatter",
          height: 400,
          zoom: {
            enabled: true,
          },
        },
        xaxis: {
          title: {
            text: chartData.xLabel,
          },
          type: "numeric",
        },
        yaxis: {
          title: {
            text: chartData.yLabel,
          },
        },
        colors: ["#3B82F6"],
      }
    : {};

  return (
    <div className="min-h-screen bg-[#EEF0F2]">
      {/* Header */}
      <div className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Scatter Plot</h1>
          <p className="mt-2 text-blue-100">
            Buat scatter plot untuk memvisualisasikan hubungan dan korelasi antara dua set data numerik.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Data</h2>
              <p className="text-sm font-medium text-gray-700 mb-2">
                <span className="inline-flex items-center gap-1">
                                <Download size={16} /> Download template terlebih dahulu:{" "}
                                </span>
                <a
                  href="/dokumen/Template_Visualisasi_Data.xlsx"
                  download
                  className="text-utama hover:underline"
                >
                  Template_Visualisasi_Data
                </a>
              </p>

              {/* File Upload */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pilih File Data
                </label>
                <div
                  className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-utama transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                  />
                  <div className="text-gray-400 mb-2 flex justify-center">
                    <UploadCloud className="h-12 w-12" />
                  </div>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium text-utama">Klik untuk upload</span> atau drag & drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">CSV, XLSX, XLS</p>
                </div>
                {file && (
                  <div className="mt-2 text-sm text-gray-600">
                    File uploaded: {file.name}
                  </div>
                )}
              </div>

              {data.length > 0 && (
                <>
                  {/* Column Selection */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pilih Kolom X
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={xColumn}
                      onChange={(e) => {
                        setXColumn(e.target.value);
                        if (chartData) generateScatterPlot();
                      }}
                    >
                      <option value="">Pilih kolom X...</option>
                      {numericColumns.map((col) => (
                        <option key={col} value={col}>
                          {col}
                        </option>
                      ))}
                    </select>

                    <label className="block text-sm font-medium text-gray-700 mt-4 mb-2">
                      Pilih Kolom Y
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={yColumn}
                      onChange={(e) => {
                        setYColumn(e.target.value);
                        if (chartData) generateScatterPlot();
                      }}
                    >
                      <option value="">Pilih kolom Y...</option>
                      {numericColumns.map((col) => (
                        <option key={col} value={col}>
                          {col}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Generate Button */}
                  <button
                    onClick={generateScatterPlot}
                    disabled={isGenerating || !xColumn || !yColumn}
                    className="w-full bg-utama text-white py-3 px-4 rounded-lg hover:bg-utama-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {isGenerating ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Generating...
                      </>
                    ) : (
                      "Generate Scatter Plot"
                    )}
                  </button>
                </>
              )}
            </div>

            {/* Data Preview */}
            {data.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview Data</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        {columns.map((col) => (
                          <th
                            key={col}
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {data.slice(0, 5).map((row, idx) => (
                        <tr key={idx}>
                          {columns.map((col) => (
                            <td
                              key={col}
                              className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                            >
                              {row[col] ?? "-"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Chart Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              {chartData ? (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Scatter Plot</h2>
                  </div>
                  <div style={{ height: "400px" }}>
                    <ReactApexChart
                      options={chartOptions}
                      series={chartData.series}
                      type="scatter"
                      height={400}
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4 flex justify-center">
                    <svg
                      width="64"
                      height="64"
                      viewBox="0 0 64 64"
                      fill="none"
                      className="mx-auto h-16 w-16"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="64" height="64" fill="none" />
                      <circle cx="12" cy="52" r="4" fill="gray" />
                      <circle cx="20" cy="34" r="3" fill="gray" />
                      <circle cx="32" cy="44" r="5" fill="gray" />
                      <circle cx="44" cy="24" r="4" fill="gray" />
                      <circle cx="52" cy="12" r="3" fill="gray" />
                      <circle cx="36" cy="16" r="2" fill="gray" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada data</h3>
                  <p className="text-gray-500">
                    Upload file data terlebih dahulu untuk membuat scatter plot
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 flex items-center ${
            toast.type === "success" ? "bg-green-500" : "bg-red-500"
          } text-white`}
        >
          <span>{toast.message}</span>
          <button onClick={() => setToast(null)} className="ml-4 hover:text-gray-200">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}