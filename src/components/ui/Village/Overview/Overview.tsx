"use client";

import Dropdown from "./Dropdown";
import { useContext, useState, useEffect, useCallback } from "react";
import { ModalContext } from "../ModalReport/ModalReport";
import TableMenu from "../TableAnggaran/TableMenu";
import Button from "../../Navbar/Button";
import handleExcel from "@/utils/excel";
import { useRouter } from "next/navigation";
import { Village } from "@prisma/client";
import { getTextColor } from "@/utils/colors";
import TemplateModal from "../TableAnggaran/Admin/TemplateModal";
import { getAvailableYears } from "@/action/getAvailableYears";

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
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [autoTemplateEdit, setAutoTemplateEdit] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch year options from database
  const [yearOptions, setYearOptions] = useState<number[]>(() => {
    const baseYears = Array.from(
      { length: currentDate.getFullYear() - 2023 + 2 },
      (_, i) => 2023 + i
    );
    return baseYears;
  });

  const refreshYears = useCallback(async () => {
    const years = await getAvailableYears(village.id);
    setYearOptions(years);
  }, [village.id]);

  useEffect(() => {
    refreshYears();
  }, [refreshYears]);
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
        {role === "admin" && (
          <Button
            className="rounded-md bg-[#E27303] hover:bg-[#C25A00] text-white py-2 px-4 font-semibold flex justify-center items-center w-fit cursor-pointer"
            onClick={() => setShowTemplateModal(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <p>Tambah Template</p>
          </Button>
        )}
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
          selectId="year"
          dateValue={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          {yearOptions.map((y) => (
            <option key={y} value={y.toString()}>{y}</option>
          ))}
        </Dropdown>

        <Dropdown
          selectId="semester"
          dateValue={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
          <option value="3">Semua</option>
        </Dropdown>
      </div>

      <TableMenu
        key={`${selectedYear}-${selectedSemester}-${refreshKey}`}
        role={role}
        semester={Number(selectedSemester)}
        year={Number(selectedYear)}
        village={village}
        autoTemplateEdit={autoTemplateEdit}
        onTemplateEditDone={() => setAutoTemplateEdit(false)}
        onTemplateDeleted={() => { setRefreshKey(k => k + 1); refreshYears(); }}
      ></TableMenu>

      {showTemplateModal && (
        <TemplateModal
          villageId={village.id}
          onClose={() => setShowTemplateModal(false)}
          onCreated={async (year, semester) => {
            setShowTemplateModal(false);
            // Re-fetch years from database to include the new year
            await refreshYears();
            setSelectedYear(year.toString());
            setSelectedSemester(semester.toString());
            setRefreshKey(k => k + 1);
            setAutoTemplateEdit(true);
          }}
        />
      )}
    </>
  );
}
