"use client";

import Image from "next/image";
import { useState } from "react";
import { Aspiration, Village } from "@prisma/client";
import AspirasiCard from "./AspirasiCard";
import { getBorderColor, getTextColor } from "@/utils/colors";
import Dropdown from "../../Overview/Dropdown";

export default function AspirasiSection({
  role,
  sentimentData,
  aspiration,
}: {
  role: string;
  sentimentData: any;
  aspiration: Aspiration[] | null;
}) {
  const [activeTab, setActiveTab] = useState<"aspirasi" | "ai">("aspirasi");

  const getTabClass = (tabName: "aspirasi" | "ai") => {
    const isActive = activeTab === tabName;
    const activeBorderColor = getBorderColor(role);

    return `flex justify-center items-center cursor-pointer pb-0.5 border-b-3 transition-all duration-200 ${
      isActive
        ? `${activeBorderColor} opacity-100`
        : "border-transparent opacity-40 hover:opacity-70"
    }`;
  };

  if (!aspiration) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-black">Tidak ada data aspirasi.</div>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <div className="flex gap-6 items-center my-5">
          <div
            className={getTabClass("aspirasi")}
            onClick={() => setActiveTab("aspirasi")}
          >
            <Image
              src={`/assets/Village/VillageMain/${role === "user" ? "listAspirasi" : role === "admin" ? "listAspirasiAdmin" : "listAspirasiAuditor"}.svg`}
              width={23}
              height={20}
              alt="tabel"
            />
            <h3 className={`ml-2 font-semibold ${getTextColor(role)}`}>
              Daftar Aspirasi
            </h3>
          </div>

          <div className={getTabClass("ai")} onClick={() => setActiveTab("ai")}>
            <Image
              src={`/assets/Village/VillageMain/${role === "user" ? "ai" : role === "admin" ? "aiadmin" : "aiauditor"}.svg`}
              width={20}
              height={20}
              alt="ai"
            />
            <h3 className={`ml-2 font-semibold ${getTextColor(role)}`}>
              AI Sentimen
            </h3>
          </div>
        </div>
        <Dropdown
          dateValue={"2023"}
          onChange={(e) => {
            {
            }
          }}
        >
          <option value="1">Semua Status</option>
          <option value="2">Selesai</option>
          <option value="3">Ditolak</option>
          {role === "admin" && (
            <>
              <option value="4">Ditinjau</option>
            </>
          )}
        </Dropdown>
      </div>
      {!aspiration || aspiration.length === 0 && activeTab === "aspirasi" && (
        <div className="flex justify-center items-center py-8">
          <p className="text-gray-500">Tidak ada data aspirasi.</p>
        </div>
      )}


      {activeTab === "aspirasi" && aspiration && aspiration.length > 0 && (
        <div className="flex flex-col gap-5">
          {aspiration.map((asp, index) => (
            <AspirasiCard key={index} role={role} aspiration={asp} />
          ))}
          <div className="bg-gray-50 border-2 border-gray-200 p-5 rounded-2xl cursor-pointer hover:bg-gray-100 transition">
            <p className="uppercase text-center text-gray-400 font-semibold">
              Muat Aspirasi Lainnya
            </p>
          </div>
        </div>
      )}

      {activeTab === "ai" && (
        <div className="bg-gray-100 border-2 border-gray-200 p-5 rounded-2xl cursor-pointer hover:bg-gray-100 transition">
          <div className="bg-white p-8 w-fit rounded-full mx-auto mb-4 shadow-xl">
            <Image
              src={`/assets/Village/VillageMain/brain${role === "user" ? "user" : role === "admin" ? "admin" : "audit"}.svg`}
              width={75}
              height={75}
              alt="ai"
            />
          </div>
          <h1 className="uppercase text-center font-bold text-2xl">
            Analisis Sentimen AI
          </h1>
          <p className="text-center text-gray-700 mt-2 mb-5 w-2/3 mx-auto">
            Fitur ini menganalisis pola aspirasi warga menggunakan kecerdasan
            buatan untuk merangkum sentimen publik yang di perbarui setiap hari.
          </p>
          
          <div className="flex gap-5 justify-center mt-9">
            <div className="bg-white w-fit p-3 rounded-2xl text-left pr-30 pl-5">
              {sentimentData && sentimentData.score > 40 && ( <Image
                src="/assets/Village/VillageMain/graphup.svg"
                width={30}
                height={30}
                alt="graphup"
                className="my-1"
              />
              )}

              {sentimentData && sentimentData.score <= 40 && (
                <Image
                  src="/assets/Village/VillageMain/graphdown.svg"
                  width={30}
                  height={30}
                  alt="graphdown"
                  className="my-1"
              />)}

              <p className="text-gray-500 text-md mb-1 font-bold">
                {sentimentData && sentimentData.score > 40 ? "SENTIMEN POSITIF" : "SENTIMEN NEGATIF"}
              </p>
              <h1 className="font-bold text-3xl text-black">{ sentimentData ? ((sentimentData.score).toFixed(2) + "%") : "belum ada sentiment data" }</h1>
            </div>
            <div className="bg-white w-fit p-3 rounded-2xl text-left pr-30 pl-5">
              <Image
                src="/assets/Village/VillageMain/sentimenwarn.svg"
                width={30}
                height={30}
                alt="sentimen"
                className="pb-1"
              />
              <p className="text-gray-500 text-md mb-1 font-bold">
                TOPIK UTAMA
              </p>
              <h1 className="font-bold text-xl text-black"> {sentimentData ? sentimentData.topic : "belum ada sentiment data"} </h1>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
