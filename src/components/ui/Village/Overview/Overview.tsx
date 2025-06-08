"use client";

import { useRouter } from "next/navigation";
import Dropdown from "./Dropdown";
import handleExcel from "@/utils/excel";
import { useContext, useState } from "react";
import { ModalContext } from "../ModalReport/ModalReport";
import TableMenu from "../Table/TableMenu";
import { Village } from "@prisma/client";

export default function Overview({ village }: { village: Village }) {
  const route = useRouter();
  const { setModal } = useContext(ModalContext);
  const currentDate = new Date();
  const [selectedYear, setSelectedYear] = useState(
    currentDate.getFullYear().toString()
  );
  const [selectedMonth, setSelectedMonth] = useState(
    (currentDate.getMonth() + 1).toString()
  );
  return (
    <div>
      <h1 className="font-bold text-lg text-[#16604B] mb-4">
        Total Anggaran & Realisasi {village.villageName ?? "???"}
      </h1>
      <p>Terakhir diperbaharui : {village.updatedAt.toLocaleString()}</p>
      <div className="flex gap-3">
        <Dropdown
          dateValue={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          <option value="2023">2023</option>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </Dropdown>

        <Dropdown
          dateValue={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="1">Januari</option>
          <option value="2">Februari</option>
          <option value="3">Maret</option>
          <option value="4">April</option>
          <option value="5">Mei</option>
          <option value="6">Juni</option>
          <option value="7">Juli</option>
          <option value="8">Agustus</option>
          <option value="9">September</option>
          <option value="10">Oktober</option>
          <option value="11">November</option>
          <option value="12">Desember</option>
        </Dropdown>
      </div>

      <TableMenu></TableMenu>
    </div>
  );
}
