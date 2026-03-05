"use client";

import { updateStatusLaporan } from "@/action/updateStatusLaporan";
import { deleteLaporan } from "@/action/deleteLaporan";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Image from "next/image";

export default function TableLayout({
  id,
  role,
  laporanData,
}: {
  id?: string[];
  role: string;
  laporanData: any;
}) {
  const [localData, setLocalData] = useState(laporanData);

  useEffect(() => {
    setLocalData(laporanData);
  }, [laporanData]);

  if (!localData || localData.length === 0) {
    return (
      <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-10 text-center text-gray-500">
        Belum ada laporan yang tersedia.
      </div>
    );
  }

  const handleDelete = async (laporanId: string) => {
    const result = await Swal.fire({
      title: "Hapus Laporan?",
      text: "Laporan ini akan dihapus secara permanen dan tidak dapat dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      const res = await deleteLaporan(laporanId);
      if (res.success) {
        setLocalData((prev: any[]) => prev.filter((item: any) => item.id !== laporanId));
        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: "Laporan berhasil dihapus",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: "Gagal menghapus laporan",
        });
      }
    }
  };

  // Format data sekaligus agar bisa langsung di-map
  const formattedData = localData.map((item: any) => ({
    ...item,
    tanggal: new Date(item.createdAt).toLocaleDateString("id-ID", {
      day: "numeric",
      year: "numeric",
      month: "long",
    }),
  }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div
        className={`h-1 w-full ${id ? "bg-[#08B786]" : "bg-[#0093DD]"}`}
      ></div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-sm text-left">
          <thead className="text-md text-gray-700 uppercase bg-gray-50/80 border-b border-gray-200">
            <tr>
              <th className="py-4 px-6 font-semibold w-16 text-center">NO</th>
              {!id && <th className="py-4 px-6 font-semibold">USER EMAIL</th>}
              <th className="py-4 px-6 font-semibold">NAMA DESA</th>
              <th className="py-4 px-6 font-semibold w-1/4">JUDUL DUGAAN</th>
              <th className="py-4 px-6 font-semibold">TANGGAL</th>
              <th className="py-4 px-6 font-semibold text-center">STATUS</th>
              <th className="py-4 px-6 font-semibold text-center">AKSI</th>
            </tr>
          </thead>

          <tbody className="text-gray-700">
            {formattedData.map((laporan: any, index: number) => (
              <tr
                key={laporan.id}
                className="border-b border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <td className="py-4 px-6 text-center text-gray-600">
                  {index + 1}
                </td>

                {!id && (
                  <td className="py-4 px-6 font-medium text-gray-700">
                    {laporan.user?.email || (
                      <span className="text-gray-400 italic">
                        Tidak tersedia
                      </span>
                    )}
                  </td>
                )}

                <td className="py-4 px-6">
                  {laporan.village?.villageName || "-"}
                </td>

                <td className="py-4 px-6 font-medium text-gray-800">
                  {laporan.title}
                </td>

                <td className="py-4 px-6 text-gray-700">{laporan.tanggal}</td>

                <td className="py-4 px-6 text-center">
                  {!id ? (
                    <select
                      onChange={async (e) => {
                        const newStatus = e.target.value;
                        await updateStatusLaporan([
                          {
                            id: laporan.id,
                            status: newStatus,
                          },
                        ]);
                      }}
                      name="status"
                      id={`status-${laporan.id}`}
                      className="py-1.5 px-3 rounded-lg text-sm border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0093DD] focus:border-transparent cursor-pointer transition-all"
                      defaultValue={laporan.status}
                    >
                      <option value="Sedang Diproses">Sedang Diproses</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  ) : (
                    <span
                      className={`${laporan.status === "Selesai" ? "bg-green-50 text-green-700" : "bg-blue-50 text-blue-700"} border border-blue-200 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide capitalize`}
                    >
                      {laporan.status}
                    </span>
                  )}
                </td>

                <td className="py-4 px-6 text-center">
                  <div className="flex items-center justify-center gap-2">
                    {/* View Button */}
                    <button
                      title="Lihat Detail"
                      className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 rounded-lg transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        // TODO: Implement view details functionality
                        Swal.fire({
                          title: "Detail Laporan",
                          html: `
                            <div class="text-left">
                              <p><strong>Judul:</strong> ${laporan.title}</p>
                              <p><strong>Desa:</strong> ${laporan.village?.villageName}</p>
                              <p><strong>Tanggal:</strong> ${laporan.tanggal}</p>
                              <p><strong>Keterangan:</strong> ${laporan.description}</p>
                              <p><strong>Sasaran:</strong> ${laporan.mainCategory}</p>
                            </div>
                          `,
                          confirmButtonColor: "#0093DD",
                        });
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      </svg>
                    </button>

                    {/* Delete Button */}
                    <button
                      title="Hapus Laporan"
                      className="p-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 rounded-lg transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(laporan.id);
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
