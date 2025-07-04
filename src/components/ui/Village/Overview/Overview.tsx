"use client";

import Dropdown from "./Dropdown";
import { useContext, useState } from "react";
import { ModalContext } from "../ModalReport/ModalReport";
import TableMenu from "../Table/TableMenu";
import Button from "../../Navbar/Button";
import handleExcel from "@/utils/excel";
import { useRouter } from "next/navigation";
import { Village } from "@prisma/client";

export default function Overview({
  village,
  role,
  session,
}: {
  village: Village;
  role: string;
  session: any;
}) {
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
      <h1
        className={`font-bold text-lg ${
          role === "auditor" ? "text-[#0093DD]" : "text-[#16604B]"
        }  mb-4`}
      >
        Total Anggaran & Realisasi {village.villageName ?? "???"}
      </h1>
      <p className="mb-4">
        Terakhir diperbaharui : {village.updatedAt.toLocaleString()}
      </p>
      <div className="flex gap-2 my-5">
        <Button
          className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-center items-center w-3/8 md:w-1/8 cursor-pointer"
          onClick={() => route.replace("/")}
        >
          <img
            src="/assets/Village/VillageMain/arrowleft.svg"
            className="mr-2"
            alt=""
          />
          <p>Kembali</p>
        </Button>
        <Button
          className="rounded-md bg-[#5DAB2C] text-white py-2 px-4 font-semibold flex justify-center items-center  w-3/8 md:w-1/8 cursor-pointer"
          onClick={handleExcel}
        >
          <p>Unduh</p>
          <img
            src="/assets/Village/VillageMain/download.svg"
            className="ml-2"
            alt=""
          />
        </Button>
        {role === "user" && (
          <Button
            className="rounded-md bg-[#E20303] text-white py-2 px-4 font-semibold flex justify-center items-center  w-3/8 md:w-1/8 cursor-pointer"
            onClick={
              session
                ? () => setModal(true)
                : () => {
                    route.push("/login");
                  }
            }
          >
            <img
              src="/assets/Village/VillageMain/lapor.svg"
              className="mr-2"
              alt=""
            />
            <p>Lapor</p>
          </Button>
        )}
      </div>
      <div className="flex justify-between">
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

        {role === "auditor" && (
          <div>
            <select
              name="status"
              id="status"
              className="p-2 bg-gray-100 rounded-lg"
              defaultValue={"Pilih Status"}
            >
              <option value="2025" className="hidden">
                Pilih Status
              </option>
              <option value="2025">Sedang di Audit</option>
              <option value="2024">Sedang di Proses</option>
              <option value="2023">Selesai</option>
            </select>
          </div>
        )}
      </div>

      <TableMenu
        role={role}
        month={Number(selectedMonth)}
        year={Number(selectedYear)}
        village={village}
      ></TableMenu>
    </div>
  );
}
