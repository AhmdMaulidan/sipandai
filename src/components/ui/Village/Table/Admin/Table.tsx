export default function Table({
  data,
  editRow,
  setEditRow,
  handleChange,
  handleSave,
  title,
}: any) {
  const totalBudget = data.reduce(
    (sum: number, row: any) => sum + parseInt(row.budgetAmount || 0),
    0
  );

  const totalRealisasi = data.reduce(
    (sum: number, row: any) => sum + parseInt(row.realization || 0),
    0
  );

  const totalPersen =
    totalBudget > 0
      ? ((totalRealisasi / totalBudget) * 100).toFixed(2)
      : "-";

  return (
    <>
      <table className="table-auto w-full mb-6">
        <thead>
          <tr>
            <th
              className="p-2 border border-gray-400 font-semibold"
              colSpan={7}
            >
              {title}
            </th>
          </tr>
          <tr>
            <th className="p-2 border border-gray-400 font-semibold">NO</th>
            <th className="p-2 border border-gray-400 font-semibold">AKSI</th>
            <th className="p-2 border border-gray-400 font-semibold">
              KODE REKENING
            </th>
            <th className="p-2 border border-gray-400 font-semibold">URAIAN</th>
            <th className="p-2 border border-gray-400 font-semibold">
              ANGGARAN
            </th>
            <th className="p-2 border border-gray-400 font-semibold">
              REALISASI
            </th>
            <th className="p-2 border border-gray-400 font-semibold">%</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row: any) => {
            const budgetAmount = parseInt(row.budgetAmount || 0);
            const realization = parseInt(row.realization || 0);
            const persen =
              budgetAmount > 0 ? ((realization / budgetAmount) * 100).toFixed(2) : "-";

            return (
              <tr key={row.id} className="text-center">
                <td className="p-2 border border-gray-400">{row.itemCode}</td>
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
                <td className="p-2 border border-gray-400">{row.itemCode}</td>
                <td className="p-2 border border-gray-400">{row.description}</td>
                <td className="p-2 border border-gray-400">
                  {editRow === row.id ? (
                    <input
                      className="border rounded px-2 py-1 w-full"
                      type="text"
                      value={row.budgetAmount}
                      onChange={(e) =>
                        handleChange(row.id, "budgetAmount", e.target.value)
                      }
                    />
                  ) : (
                    `Rp ${budgetAmount.toLocaleString("id-ID")}`
                  )}
                </td>
                <td className="p-2 border border-gray-400">
                  {editRow === row.id ? (
                    <input
                      className="border rounded px-2 py-1 w-full"
                      type="text"
                      value={row.realization}
                      onChange={(e) =>
                        handleChange(row.id, "realization", e.target.value)
                      }
                    />
                  ) : (
                    `Rp ${realization.toLocaleString("id-ID")}`
                  )}
                </td>
                <td className="p-2 border border-gray-400">
                  {persen !== "-" ? `${persen} %` : "-"}
                </td>
              </tr>
            );
          })}

          <tr>
            <td
              colSpan={4}
              className="p-2 border border-gray-400 font-semibold"
            >
              Total {title}
            </td>
            <td className="p-2 border border-gray-400 font-semibold text-right">
              Rp {totalBudget.toLocaleString("id-ID")}
            </td>
            <td className="p-2 border border-gray-400 font-semibold text-right">
              Rp {totalRealisasi.toLocaleString("id-ID")}
            </td>
            <td className="p-2 border border-gray-400 font-semibold text-center">
              {totalPersen !== "-" ? `${totalPersen} %` : "-"}
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
