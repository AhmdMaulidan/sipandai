import { pendapatanAsli } from "@/services/adminTable";
import { useState } from "react";

export default function InputTable() {
  const [data, setData] = useState<any>(pendapatanAsli);
  const [editRow, setEditRow] = useState(null);

  const handleChange = (id: number, field: string, value: string) => {
    setData((prev: any) =>
      prev.map((item: any) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSave = () => {
    setEditRow(null);
  };

  return (
    <table className="table-auto w-full mb-6">
      <thead>
        <tr>
          <th className="p-2 border border-gray-400 font-semibold" colSpan={6}>
            {data.judul}
          </th>
        </tr>
        <tr>
          <th className="p-2 border border-gray-400 font-semibold">NO</th>
          <th className="p-2 border border-gray-400 font-semibold">AKSI</th>
          <th className="p-2 border border-gray-400 font-semibold">
            KODE REKENING
          </th>
          <th className="p-2 border border-gray-400 font-semibold">URAIAN</th>
          <th className="p-2 border border-gray-400 font-semibold">ANGGARAN</th>
          <th className="p-2 border border-gray-400 font-semibold">
            REALISASI
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row: any) => (
          <tr key={row.id} className="text-center">
            <td className="p-2 border border-gray-400">{row.id}</td>
            <td className="p-2 border border-gray-400">
              {editRow === row.id ? (
                <button
                  className="bg-green-500 text-white px-2 py-1 rounded"
                  onClick={handleSave}
                >
                  ✅
                </button>
              ) : (
                <button
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                  onClick={() => setEditRow(row.id)}
                >
                  ✏️
                </button>
              )}
            </td>
            <td className="p-2 border border-gray-400">{row.kode}</td>
            <td className="p-2 border border-gray-400">{row.uraian}</td>
            <td className="p-2 border border-gray-400">
              {editRow === row.id ? (
                <input
                  className="border rounded px-2 py-1 w-full"
                  type="text"
                  value={row.anggaran}
                  onChange={(e) =>
                    handleChange(row.id, "anggaran", e.target.value)
                  }
                />
              ) : (
                `Rp ${parseInt(row.anggaran).toLocaleString("id-ID")}`
              )}
            </td>
            <td className="p-2 border border-gray-400">
              {editRow === row.id ? (
                <input
                  className="border rounded px-2 py-1 w-full"
                  type="text"
                  value={row.realisasi}
                  onChange={(e) =>
                    handleChange(row.id, "realisasi", e.target.value)
                  }
                />
              ) : (
                `Rp ${parseInt(row.realisasi).toLocaleString("id-ID")}`
              )}
            </td>
          </tr>
        ))}
        <tr>
          <td colSpan={5} className="p-2 border border-gray-400 font-semibold">
            Total {data.judul}
          </td>
          <td className="p-2 border border-gray-400 font-semibold text-right">
            Rp 1.000.500.900
          </td>
        </tr>
      </tbody>
    </table>
  );
}
