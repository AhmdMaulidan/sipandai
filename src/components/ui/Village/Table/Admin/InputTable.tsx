import { useEffect, useState } from "react";
import Table from "./Table";

export default function InputTable({
  pendapatanAsli,
  transfer,
  pendapatanLain,
}: any) {
  const [data, setData] = useState<any[]>([]); // array dari semua data
  const [editRow, setEditRow] = useState<string | null>(null);

  useEffect(() => {
    setData([
      { rows: [...pendapatanAsli] },
      { rows: [...transfer] },
      { rows: [...pendapatanLain] },
    ]);
  }, [pendapatanAsli, transfer, pendapatanLain]);

  const handleChange1 = (id: string, field: string, value: string) => {
    const updated = data.map((table) => ({
      ...table,
      rows: table.rows.map((item: any) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
    setData(updated);
  };

  const handleSave = () => {
    setEditRow(null);
    console.log("Data disimpan: ", data);
  };

  return (
    <>
      {data.map((section, index) => (
        <Table
          key={index}
          title={section.judul}
          data={section.rows}
          editRow={editRow}
          setEditRow={setEditRow}
          handleChange={handleChange1}
          handleSave={handleSave}
        />
      ))}
    </>
  );
}
