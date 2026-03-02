"use client";

import Dropdown from "./Dropdown";
import { useContext, useState } from "react";
import { ModalContext } from "../ModalReport/ModalReport";
import TableMenu from "../TableAnggaran/TableMenu";
import Button from "../../Navbar/Button";
import handleExcel from "@/utils/excel";
import { useRouter } from "next/navigation";
import { Village } from "@prisma/client";
import { get } from "http";
import { getTextColor } from "@/utils/colors";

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
    currentDate.getFullYear().toString(),
  );
  const [selectedSemester, setSelectedSemester] = useState(
    ()=> {
      const month  = (currentDate.getMonth() + 1).toString()
      return Number(month) <= 6 ? "1" : "2"
    }
  );
  return (
    <>
      <h1 className={`font-bold text-lg ${getTextColor(role)}  mb-4`}>
        Total Anggaran & Realisasi {village.villageName ?? "???"}
      </h1>
      <p className="mb-4 text-sm text-gray-500">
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
            className="rounded-md bg-[#E20303] text-white py-2 px-4 font-semibold flex justify-center items-center  w-44 cursor-pointer"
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
            <p>Lapor APDes</p>
          </Button>
        )}
      </div>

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
          dateValue={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
          <option value="3">Semua</option>
        </Dropdown>
      </div>

      <TableMenu
        role={role}
        semester={Number(selectedSemester)}
        year={Number(selectedYear)}
        village={village}
      ></TableMenu>
    </>
  );
}
