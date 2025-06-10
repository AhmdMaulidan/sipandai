"use client";

import Dropdown from "./Dropdown";
import { useContext, useState } from "react";
import { ModalContext } from "../ModalReport/ModalReport";
import { Village } from "@prisma/client";
import Button from "../../Navbar/Button";
import handleExcel from "@/utils/excel";
import { useRouter } from "next/navigation";
import AdminTable from "../Table/Admin/AdminTable";
import { ModalInputContext } from "../ModalReport/ModalInput";
import InputTable from "../Table/Admin/InputTable";
import {
  pendapatanAsli,
  pendapatanLain,
  transfer,
} from "@/services/adminTable";

export default function AdminOverview() {
  const route = useRouter();
  const { setModal } = useContext(ModalInputContext);

  const [table, setTable] = useState(false);
  const [activeTable, setActiveTable] = useState("Pendapatan");

  const currentDate = new Date();
  const [selectedYear, setSelectedYear] = useState(
    currentDate.getFullYear().toString()
  );

  return (
    <div>
      <h1 className="font-bold text-lg text-[#E27303] mb-4">Laporan APDes</h1>
      <div className="w-full h-[3px] bg-[#E27303]"></div>

      {table ? (
        <>
          <div className=" my-5 flex gap-3">
            <Button
              className="rounded-md bg-[#337eb8] text-white py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer"
              onClick={() => setTable(false)}
            >
              <img
                src="/assets/Village/VillageMain/arrowleft.svg"
                className="border-r-2 border-white pr-2"
                alt=""
              />
              <p className="pl-2">Keluar</p>
            </Button>
            <Button
              className={`rounded-md py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer ${
                activeTable === "Pendapatan"
                  ? "bg-[#2310ef] text-white"
                  : "bg-gray-200 text-black"
              }`}
              onClick={() => setActiveTable("Pendapatan")}
            >
              <p>Pendapatan</p>
            </Button>
            <Button
              className={`rounded-md py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer ${
                activeTable === "Belanja"
                  ? "bg-[#2310ef] text-white"
                  : "bg-gray-200 text-black"
              }`}
              onClick={() => setActiveTable("Belanja")}
            >
              <p>Belanja</p>
            </Button>
            <Button
              className={`rounded-md py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer ${
                activeTable === "Pembiayaan"
                  ? "bg-[#2310ef] text-white"
                  : "bg-gray-200 text-black"
              }`}
              onClick={() => setActiveTable("Pembiayaan")}
            >
              <p>Pembiayaan</p>
            </Button>
          </div>

          {activeTable === "Pendapatan" && (
            <div>
              <h1 className="font-bold text-lg text-[#E27303] mt-8 mb-4 ">
                1. Pendapatan
              </h1>

              <InputTable></InputTable>
            </div>
          )}

          {/* {activeTable === "Belanja" && (
            <div>
              <h1 className="font-bold text-lg text-[#E27303] mt-8 mb-4 ">
                1. Pendapatan
              </h1>

              {Array.from({ length: pendapatanData.length }).map((_, index) => (
                <InputTable
                  key={index}
                  initialData={pendapatanData}
                ></InputTable>
              ))}
            </div>
          )}

          {activeTable === "Pembiayaan" && (
            <div>
              <h1 className="font-bold text-lg text-[#E27303] mt-8 mb-4 ">
                1. Pendapatan
              </h1>

              {Array.from({ length: pendapatanData.length }).map((_, index) => (
                <InputTable
                  key={index}
                  initialData={pendapatanData}
                ></InputTable>
              ))}
            </div>
          )} */}
        </>
      ) : (
        <>
          <div className=" my-5">
            <Button
              className="rounded-md bg-[#5DAB2C] text-white py-2 px-4 font-semibold flex justify-around items-center w-2/8 cursor-pointer"
              onClick={() => setModal(true)}
            >
              <img
                src="/assets/Village/VillageMain/adminplus.svg"
                className="border-r-2 border-white pr-6"
                alt=""
              />
              <p>Tambah Laporan</p>
            </Button>
          </div>
          <div>
            <Dropdown
              dateValue={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
            </Dropdown>
          </div>
          <AdminTable setTable={setTable}></AdminTable>
        </>
      )}
    </div>
  );
}
