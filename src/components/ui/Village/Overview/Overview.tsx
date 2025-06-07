"use client";

import { useRouter } from "next/navigation";
import Button from "../../Navbar/Button";
import Dropdown from "./Dropdown";
import handleExcel from "@/utils/excel";
import { useContext } from "react";
import { ModalContext } from "../ModalReport/ModalReport";

export default function Overview() {
  const route = useRouter();
  const { setModal } = useContext(ModalContext);

  return (
    <div>
      <h1 className="font-bold text-lg text-[#16604B] mb-4">
        Total Anggaran & Realisasi Desa Bati-Bati
      </h1>
      <p>Terakhir diperbaharui : 6 Mei 2025</p>
      <div className="flex gap-2 my-5">
        <Button
          className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer"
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
          className="rounded-md bg-[#5DAB2C] text-white py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer"
          onClick={handleExcel}
        >
          <p>Unduh</p>
          <img
            src="/assets/Village/VillageMain/download.svg"
            className="ml-2"
            alt=""
          />
        </Button>
        <Button
          className="rounded-md bg-[#E20303] text-white py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer"
          onClick={() => setModal(true)}
        >
          <img
            src="/assets/Village/VillageMain/lapor.svg"
            className="mr-2"
            alt=""
          />
          <p>Lapor</p>
        </Button>
        <Button className="rounded-md bg-[#E2E8F0] text-black py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer">
          <img
            src="/assets/Village/VillageMain/share.svg"
            className="mr-2"
            alt=""
          />
          <p>Bagikan</p>
        </Button>
      </div>
      <div className="flex gap-3">
        <Dropdown dateValue={"2025"}>
          <option value="2023">2023</option>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </Dropdown>

        <Dropdown dateValue={"Juni"}>
          <option value="Januari">Januari</option>
          <option value="Februari">Februari</option>
          <option value="Maret">Maret</option>
          <option value="April">April</option>
          <option value="Mei">Mei</option>
          <option value="Juni">Juni</option>
          <option value="Juli">Juli</option>
          <option value="Agustus">Agustus</option>
          <option value="September">September</option>
          <option value="Oktober">Oktober</option>
          <option value="November">November</option>
          <option value="Desember">Desember</option>
        </Dropdown>
      </div>
    </div>
  );
}
