import { useEffect, useState } from "react";
import Table from "./Table";

export default function InputTable({
  sections = [], // array of { judul: string, rows: object[] }
}: {
  sections: { judul: string; rows: any[] }[];
}) {
  const [data, setData] = useState<any[]>([]);
  const [editRow, setEditRow] = useState<string | null>(null);

  useEffect(() => {
    setData(sections);
  }, [sections]);

  const handleChange = (id: string, field: string, value: string) => {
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
          handleChange={handleChange}
          handleSave={handleSave}
        />
      ))}
    </>
  );
}
