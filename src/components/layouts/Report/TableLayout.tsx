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
    return null;
  }
  const formattedData = laporanData.map((item: any) => ({
    ...item,
    tanggal: new Date(item.createdAt).toLocaleDateString("id-ID", {
      day: "numeric",
      year: "numeric",
      month: "long",
    }),
  }));

  console.log("Formatted data:", formattedData[0].tanggal);
  return (
    <div
      className={`bg-white py-2 px-4 border-t-3 ${
        id ? "border-green-400" : "border-blue-400"
      } rounded-xl`}
    >
      <div className="overflow-x-auto md:w-[98%] rounded-lg border border-gray-300 mx-auto my-4">
        <table className="w-full min-w-[750px] text-sm">
          <thead className="text-center">
            <tr>
              <th className="py-2 px-3 border border-gray-300">NO</th>
              {!id && (
                <th className="py-2 px-3 border border-gray-300">USER EMAIL</th>
              )}
              <th className="py-2 px-3 border border-gray-300">NAMA DESA</th>
              <th className="py-2 px-3 border border-gray-300">JUDUL DUGAAN</th>
              <th className="py-2 px-3 border border-gray-300">TANGGAL</th>
              <th className="py-2 px-3 border border-gray-300">STATUS</th>
            </tr>
          </thead>
          <tbody className="text-center font-semibold">
            {laporanData.map((laporan: any, index: number) => (
              <tr key={laporan.id}>
                <td className="py-2 px-3 border border-gray-200">
                  {index + 1}
                </td>

                {!id && (
                  <td className="py-2 px-3 border border-gray-200">
                    {laporan.user?.email || "Email tidak tersedia"}
                  </td>
                )}
                <td className="py-2 px-3 border border-gray-200">
                  {laporan.village?.villageName}
                </td>
                <td className="py-2 px-3 border border-gray-200">
                  {laporan.title}
                </td>
                <td className="py-2 px-3 border border-gray-200">
                  {formattedData[index]?.tanggal || "Tanggal tidak tersedia"}
                </td>
                <td className="py-2 px-3 border border-gray-200">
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
                      className="py-1 px-2 rounded-lg text-sm border border-gray-500"
                      defaultValue={laporan.status}
                    >
                      <option value="Sedang Diproses">Sedang Diproses</option>
                      <option value="Sedang di Audit">Sedang di Audit</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  ) : (
                    <span className="bg-blue-600 py-1 px-3 rounded-md text-sm font-semibold text-white">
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
