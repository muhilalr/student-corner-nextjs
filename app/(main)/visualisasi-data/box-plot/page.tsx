"use client";

import React, { useState, useRef } from "react";
import dynamic from "next/dynamic";
import * as XLSX from "xlsx";
import { UploadCloud, X, BarChartHorizontal, Download } from "lucide-react";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

function quantile(sortedArr: number[], q: number) {
  const pos = (sortedArr.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (sortedArr[base + 1] !== undefined) {
    return sortedArr[base] + rest * (sortedArr[base + 1] - sortedArr[base]);
  } else {
    return sortedArr[base];
  }
}

export default function BoxPlotPage() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [numericColumns, setNumericColumns] = useState<string[]>([]);
  const [columnTypes, setColumnTypes] = useState<Record<string, string>>({});
  
  const [selectedColumn, setSelectedColumn] = useState<string>("");
  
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
        const types: Record<string, string> = {};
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
          types[col] = isNum ? "numeric" : "text";
          if (isNum) numCols.push(col);
        });

        setData(jsonData);
        setColumns(cols);
        setNumericColumns(numCols);
        setColumnTypes(types);
        setChartData(null);
      } catch (error) {
        showToast("Error membaca file. Pastikan formatnya CSV atau Excel yang valid.");
        console.error(error);
      }
    };
    reader.readAsBinaryString(uploadedFile);
  };

  const generateBoxPlot = () => {
    if (!selectedColumn || data.length === 0) {
      showToast("Pilih kolom terlebih dahulu");
      return;
    }

    if (columnTypes[selectedColumn] !== "numeric") {
      showToast(`Kolom "${selectedColumn}" bukan numerik.`);
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      try {
        const values = data
          .map((d) => parseFloat(d[selectedColumn]))
          .filter((v) => !isNaN(v))
          .sort((a, b) => a - b);

        if (values.length === 0) {
          showToast("Kolom yang dipilih tidak memiliki data numerik valid.");
          setIsGenerating(false);
          return;
        }

        const min = values[0];
        const q1 = quantile(values, 0.25);
        const median = quantile(values, 0.5);
        const q3 = quantile(values, 0.75);
        const max = values[values.length - 1];

        setChartData({
          series: [
            {
              type: "boxPlot",
              data: [
                {
                  x: "All Data",
                  y: [min, q1, median, q3, max],
                },
              ],
            },
          ],
          columnName: selectedColumn,
        });
      } catch (error) {
        showToast("Error saat membuat box plot.");
        console.error(error);
      } finally {
        setIsGenerating(false);
      }
    }, 500);
  };

  const chartOptions: any = chartData
    ? {
        chart: {
          type: "boxPlot",
          height: 400,
          toolbar: {
            show: true,
            tools: {
              download: true,
              selection: true,
              zoom: true,
              zoomin: true,
              zoomout: true,
              pan: true,
              reset: true,
            },
          },
        },
        title: {
          text: `Box Plot of ${chartData.columnName}`,
          align: "center",
          style: {
            fontSize: "16px",
            fontWeight: "bold",
          },
        },
        xaxis: {
          title: {
            text: chartData.columnName,
          },
        },
        tooltip: {
          shared: false,
          custom: function ({ seriesIndex, dataPointIndex, w }: any) {
            const y = w.config.series[seriesIndex].data[dataPointIndex].y;
            return `<div class="px-2 py-1">
                      <div><strong>Min:</strong> ${y[0].toFixed(2)}</div>
                      <div><strong>Q1 :</strong> ${y[1].toFixed(2)}</div>
                      <div><strong>Median:</strong> ${y[2].toFixed(2)}</div>
                      <div><strong>Q3 :</strong> ${y[3].toFixed(2)}</div>
                      <div><strong>Max:</strong> ${y[4].toFixed(2)}</div>
                    </div>`;
          },
        },
      }
    : {};

  return (
    <div className="min-h-screen bg-[#EEF0F2]">
      {/* Header */}
      <div className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Box Plot</h1>
          <p className="mt-2 text-blue-100">
            Visualisasikan sebaran data numerik Anda dengan box plot (min, Q1, median, Q3, max).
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
                      Pilih Kolom
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={selectedColumn}
                      onChange={(e) => {
                        setSelectedColumn(e.target.value);
                        if (chartData) generateBoxPlot();
                      }}
                    >
                      <option value="">Pilih kolom untuk box plot...</option>
                      <optgroup label="Numeric Columns (Recommended)">
                        {numericColumns.map((col) => (
                          <option key={col} value={col}>
                            {col} (numeric)
                          </option>
                        ))}
                      </optgroup>
                      {columns.filter((c) => !numericColumns.includes(c)).length > 0 && (
                        <optgroup label="Other Columns">
                          {columns
                            .filter((c) => !numericColumns.includes(c))
                            .map((col) => (
                              <option key={col} value={col}>
                                {col} ({columnTypes[col]})
                              </option>
                            ))}
                        </optgroup>
                      )}
                    </select>
                  </div>

                  {/* Generate Button */}
                  <button
                    onClick={generateBoxPlot}
                    disabled={isGenerating || !selectedColumn}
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
                      "Generate Box Plot"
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
                    <h2 className="text-xl font-semibold text-gray-900">Box Plot</h2>
                  </div>
                  <div style={{ height: "400px" }}>
                    <ReactApexChart
                      options={chartOptions}
                      series={chartData.series}
                      type="boxPlot"
                      height={400}
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4 flex justify-center">
                    <BarChartHorizontal className="h-16 w-16 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada data</h3>
                  <p className="text-gray-500">
                    Upload file data terlebih dahulu untuk membuat box plot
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