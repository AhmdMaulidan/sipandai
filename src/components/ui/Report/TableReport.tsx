"use client";

import Image from "next/image";
import { useState } from "react";

export default function TableReport() {
  const [laporanData, setLaporanData] = useState([
    {
      id: 1,
      namaDesa: "Bati-Bati",
      judul: "Laporan Jembatan",
      tanggal: "25 Maret 2025",
      status: "pending",
    },
    {
      id: 2,
      namaDesa: "Banua Lawas",
      judul: "Pencemaran Air",
      tanggal: "20 Maret 2025",
      status: "audit",
    },
    {
      id: 3,
      namaDesa: "Kurau",
      judul: "Listrik Padam",
      tanggal: "15 Maret 2025",
      status: "selesai",
    },
    {
      id: 4,
      namaDesa: "Tambang Ulang",
      judul: "Jalan Rusak",
      tanggal: "10 Maret 2025",
      status: "pending",
    },
    {
      id: 5,
      namaDesa: "Takisung",
      judul: "Drainase Tersumbat",
      tanggal: "5 Maret 2025",
      status: "selesai",
    },
  ]);

  const truly = false;

  const handleDelete = (id: number) => {
    setLaporanData((prev) => prev.filter((laporan) => laporan.id !== id));
  };

  return (
    <div className="bg-white py-2 px-4 border-t-3 border-green-400 rounded-xl">
      <div className="overflow-hidden rounded-lg border border-gray-300 w-[98%] mx-auto my-4">
        <table className="w-full text-sm">
          <thead className="text-center">
            <tr>
              <th className="py-2 px-3 border border-gray-300">NO</th>
              <th className="py-2 px-3 border border-gray-300">AKSI</th>
              <th className="py-2 px-3 border border-gray-300">NAMA DESA</th>
              <th className="py-2 px-3 border border-gray-300">JUDUL DUGAAN</th>
              <th className="py-2 px-3 border border-gray-300">TANGGAL</th>
              <th className="py-2 px-3 border border-gray-300">STATUS</th>
            </tr>
          </thead>
          <tbody className="text-center font-semibold">
            {laporanData.map((laporan, index) => (
              <tr key={laporan.id}>
                <td className="py-1 px-3 border border-gray-200">
                  {index + 1}
                </td>
                <td className="py-2 px-3 border border-gray-200">
                  <Image
                    src="/assets/report/hapus.svg"
                    alt="logo"
                    width={40}
                    height={40}
                    className="cursor-pointer mx-auto"
                    onClick={() => handleDelete(laporan.id)}
                  />
                </td>
                <td className="py-1 px-3 border border-gray-200">
                  {laporan.namaDesa}
                </td>
                <td className="py-1 px-3 border border-gray-200">
                  {laporan.judul}
                </td>
                <td className="py-1 px-3 border border-gray-200">
                  {laporan.tanggal}
                </td>
                <td className="py-1 px-3 border border-gray-200">
                  {truly ? (
                    <select
                      name="status"
                      id="status"
                      className="py-1 px-2 rounded-lg text-sm border border-gray-500"
                      defaultValue={laporan.status}
                    >
                      <option value="pending">Sedang Diproses</option>
                      <option value="audit">Sedang di Audit</option>
                      <option value="selesai">Selesai</option>
                    </select>
                  ) : (
                    <span className="bg-blue-600 py-1 px-3 rounded-md text-sm font-semibold text-white">
                      {laporan.status === "pending"
                        ? "Sedang Diproses"
                        : laporan.status === "audit"
                        ? "Sedang di Audit"
                        : "Selesai"}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
