"use client";
import { useState } from "react";

export default function TableVillageLayout() {
  const [laporanSubmit, setLaporanSubmit] = useState([
    {
      id: 1,
      namaDesa: "Bati-Bati",
      bulan: " Maret 2025",
    },
    {
      id: 2,
      namaDesa: "Bati-Bati",
      bulan: " April 2025",
    },
    {
      id: 3,
      namaDesa: "Bati-Bati",
      bulan: " Januari 2024",
    },
    {
      id: 4,
      namaDesa: "Bati-Bati",
      bulan: " Mei 2023",
    },
    {
      id: 5,
      namaDesa: "Bati-Bati",
      bulan: " Desember 2024",
    },
  ]);

  return (
    <div className={`bg-white py-2 px-4 border-t-3 border-blue-400 rounded-xl`}>
      <div className="overflow-hidden rounded-lg border border-gray-300 w-[98%] mx-auto my-4">
        <table className="w-full text-sm">
          <thead className="text-center">
            <tr>
              <th className="py-2 px-3 border border-gray-300">NO</th>
              <th className="py-2 px-3 border border-gray-300">NAMA DESA</th>
              <th className="py-2 px-3 border border-gray-300">BULAN</th>
            </tr>
          </thead>
          <tbody className="text-center font-semibold">
            {laporanSubmit.map((laporan, index) => (
              <tr key={laporan.id}>
                <td className="py-2 px-3 border border-gray-200">
                  {index + 1}
                </td>
                <td className="py-2 px-3 border border-gray-200">
                  {laporan.namaDesa}
                </td>
                <td className="py-2 px-3 border border-gray-200">
                  {laporan.bulan}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
