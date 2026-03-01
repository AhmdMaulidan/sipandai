"use client";

import { updateStatusLaporan } from "@/action/updateStatusLaporan";

export default function TableLayout({
  id,
  role,
  laporanData,
}: {
  id?: string[];
  role: string;
  laporanData: any;
}) {
  if (!laporanData || laporanData.length === 0) {
    return (
      <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-10 text-center text-gray-500">
        Belum ada laporan yang tersedia.
      </div>
    );
  }

  // Format data sekaligus agar bisa langsung di-map
  const formattedData = laporanData.map((item: any) => ({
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
