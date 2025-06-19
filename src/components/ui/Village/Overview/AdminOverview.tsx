"use client";

import Dropdown from "./Dropdown";
import { useContext, useEffect, useState } from "react";
import Button from "../../Navbar/Button";
import AdminTable from "../Table/Admin/AdminTable";
import { ModalInputContext } from "../ModalReport/ModalInput";
import InputTable from "../Table/Admin/InputTable";
import {
  bidangPelaksanaanPembangunanDesa,
  bidangPemberdayaanMasyarakat,
  bidangPembinaanKemasyarakatan,
  bidangPenyelenggaraanPemerintahanDesa,
  penanggulanganBencanaKeadaanDaruratdanMendesak,
  pendapatanAsli,
  pendapatanLain,
  penerimaanPembiayaan,
  pengeluaranPembiayaan,
  transfer,
} from "@/services/adminTable";
import { useRouter } from "next/navigation";

export default function AdminOverview({slug}: {slug: string}) {
  const { setModal } = useContext(ModalInputContext);

  const [table, setTable] = useState(false);
  const [activeTable, setActiveTable] = useState("Pendapatan");
  const [budgetPeriod, setBudgetPeriod] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const route = useRouter();
  const currentDate = new Date();
  const [selectedYear, setSelectedYear] = useState(
    currentDate.getFullYear().toString()
  );

  useEffect(() => {
    const fetchbudgetPeriod = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `/api/villages/budgetPeriod?slug=${slug}`
        );
        const data = await response.json();
        setBudgetPeriod(data);
      } catch (error) {
        console.error("Error fetching budgetPeriod:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchbudgetPeriod();
  }, []);

  if (isLoading) {
    return <div className="text-center">Loading...</div>;
  }
  return (
    <div>
      <h1 className="font-bold text-lg text-[#E27303] mb-4">Laporan APDes</h1>
      <div className="w-full h-[3px] bg-[#E27303]"></div>

      {table ? (
        <>
          <div className=" my-5 flex gap-3">
            <Button
              className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer"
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

              <InputTable
                sections={[
                  { judul: "Pendapatan Asli Desa", rows: pendapatanAsli },
                  { judul: "Transfer", rows: transfer },
                  { judul: "Pendapatan Lain-lain", rows: pendapatanLain },
                ]}
              />
            </div>
          )}

          {activeTable === "Belanja" && (
            <div>
              <h1 className="font-bold text-lg text-[#E27303] mt-8 mb-4 ">
                2. Belanja
              </h1>

              <InputTable
                sections={[
                  {
                    judul: "Bidang Penyelenggaraan Pemerintahan Desa",
                    rows: bidangPenyelenggaraanPemerintahanDesa,
                  },
                  {
                    judul: "Bidang Pelaksanaan Pembangunan Desa",
                    rows: bidangPelaksanaanPembangunanDesa,
                  },
                  {
                    judul: "Bidang Pembinaan Kemasyarakatan",
                    rows: bidangPembinaanKemasyarakatan,
                  },
                  {
                    judul: "Bidang Pemberdayaan Masyarakat",
                    rows: bidangPemberdayaanMasyarakat,
                  },
                  {
                    judul:
                      "Penanggulangan Bencana, Keadaan Darurat dan Mendesak",
                    rows: penanggulanganBencanaKeadaanDaruratdanMendesak,
                  },
                ]}
              />
            </div>
          )}

          {activeTable === "Pembiayaan" && (
            <div>
              <h1 className="font-bold text-lg text-[#E27303] mt-8 mb-4 ">
                3. Pembiayaan
              </h1>

              <InputTable
                sections={[
                  {
                    judul: "Penerimaan Pembiayaan",
                    rows: penerimaanPembiayaan,
                  },
                  {
                    judul: "Pengeluaran Pembiayaan",
                    rows: pengeluaranPembiayaan,
                  },
                ]}
              />

              <div className="flex justify-end items-center gap-3">
                <Button
                  className="rounded-md bg-red-500 text-white py-2 px-4 font-semibold flex justify-around items-center w-2/8 cursor-pointer"
                  onClick={() => console.log("Reset")}
                >
                  <p>Reset</p>
                </Button>

                <Button
                  className="rounded-md bg-blue-500 text-white py-2 px-4 font-semibold flex justify-around items-center w-2/8 cursor-pointer"
                  onClick={() => console.log("Submit")}
                >
                  <p>Simpan</p>
                </Button>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <div className=" my-5 flex gap-3">
            <Button
              className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-around items-center w-1/8 cursor-pointer"
              onClick={() => route.back()}
            >
              <img src="/assets/Village/VillageMain/arrowleft.svg" alt="" />
              <p>Keluar</p>
            </Button>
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
          <AdminTable setTable={setTable} budgetPeriod={budgetPeriod}></AdminTable>
        </>
      )}
    </div>
  );
}
