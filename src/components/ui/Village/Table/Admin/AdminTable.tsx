"use client";

import Image from "next/image";
import { useState } from "react";

export default function AdminTable({ setTable }: { setTable: any }) {
  const [final, setFinal] = useState(false);
  const [laporanData, setLaporanData] = useState([
    {
      id: 1,
      judulLaporan: "APDes Januari 2024",
      tahun: 2025,
      tanggal: "25 Januari 2025 14:17:55",
      final: "Sudah Finalisasi",
    },
    {
      id: 2,
      judulLaporan: "APDes Maret 2024",
      tahun: 2025,
      tanggal: "20 Maret 2025 14:17:55",
      final: "Sudah Finalisasi",
    },
    {
      id: 3,
      judulLaporan: "APDes Juni 2024",
      tahun: 2025,
      tanggal: "15 Juni 2025 14:17:55",
      final: "Sudah Finalisasi",
    },
    {
      id: 4,
      judulLaporan: "APDes Oktober 2024",
      tahun: 2025,
      tanggal: "10 Oktober 2025 14:17:55",
      final: "Sudah Finalisasi",
    },
    {
      id: 5,
      judulLaporan: "APDes Desember 2024",
      tahun: 2025,
      tanggal: "5 Desember 2025 14:17:55",
      final: "Sudah Finalisasi",
    },
  ]);

  const handleDelete = (id: number) => {
    setLaporanData((prev) => prev.filter((laporan) => laporan.id !== id));
  };

  const handleSee = () => {
    setTable(true);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-300 w-[100%] mx-auto my-4">
      <table className="w-full text-sm">
        <thead className="text-center">
          <tr>
            <th className="py-2 px-3 border border-gray-300">NO</th>
            <th className="py-2 px-3 border border-gray-300">AKSI</th>
            <th className="py-2 px-3 border border-gray-300 text-left">
              JUDUL
            </th>
            <th className="py-2 px-3 border border-gray-300 text-left">
              BULAN
            </th>
            <th className="py-2 px-3 border border-gray-300">TANGGAL SUBMIT</th>
            <th className="py-2 px-3 border border-gray-300">FINALISASI</th>
          </tr>
        </thead>
        <tbody className="text-center font-semibold">
          {laporanData.map((laporan, index) => (
            <tr key={laporan.id}>
              <td className="py-1 px-3 border border-gray-200">{index + 1}</td>
              <td className="py-2 border border-gray-200 flex">
                <Image
                  src="/assets/report/eye.svg"
                  alt="logo"
                  width={40}
                  height={40}
                  className="cursor-pointer mx-auto"
                  onClick={() => handleSee()}
                />
                <Image
                  src="/assets/report/hapus.svg"
                  alt="logo"
                  width={40}
                  height={40}
                  className="cursor-pointer mx-auto"
                  onClick={() => handleDelete(laporan.id)}
                />
              </td>
              <td className="py-1 px-3 border border-gray-200 text-left">
                {laporan.judulLaporan}
              </td>
              <td className="py-1 px-3 border border-gray-200 text-left">
                {laporan.tahun}
              </td>
              <td className="py-1 px-3 border border-gray-200">
                {laporan.tanggal}
              </td>
              <td className="py-1 px-3 border border-gray-200">
                {final ? (
                  <Image
                    src={"/assets/Village/VillageMain/admincheck.svg"}
                    alt="check"
                    width={40}
                    height={40}
                    className="mx-auto cursor-pointer"
                  ></Image>
                ) : (
                  <Image
                    src={"/assets/Village/VillageMain/admincross.svg"}
                    alt="cross"
                    width={40}
                    height={40}
                    className="mx-auto cursor-pointer"
                  ></Image>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
