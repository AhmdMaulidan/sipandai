"use client";

import Image from "next/image";
import BudgetTable from "./BudgetTable";
import BudgetVisualization from "./BudgetVisualization";
import { useEffect, useState } from "react";
import SummaryAi from "./SummaryAi";
import { Village } from "@prisma/client";
import { BudgetPeriod } from "@/utils/types";
import { get } from "http";
import { getBorderColor, getTextColor } from "@/utils/colors";
import Button from "../../Navbar/Button";

export default function TableMenu({
  role,
  month,
  year,
  village,
}: {
  role: string;
  month: number;
  year: number;
  village: Village;
}) {
  const [activeTab, setActiveTab] = useState<"visualisasi" | "table" | "ai">(
    "visualisasi",
  );
  const [budgetData, setBudgetData] = useState<BudgetPeriod | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const fetchBudgetData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `/api/villages/table?id=${village.id}&year=${year}&month=${month}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch budget data");
        }

        const result = await response.json();
        setBudgetData(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchBudgetData();
  }, [village.id, year, month]);

  const getTabClass = (tabName: "visualisasi" | "table" | "ai") => {
    const isActive = activeTab === tabName;
    const activeBorderColor = getBorderColor(role);

    return `flex justify-center items-center cursor-pointer pb-0.5 border-b-3 transition-all duration-200 ${
      isActive
        ? `${activeBorderColor} opacity-100`
        : "border-transparent opacity-40 hover:opacity-70"
    }`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-black">Loading budget data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }

  if (!budgetData) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-black">
          Tidak ada data anggaran untuk tahun {year} dan bulan {month}.
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex gap-6 items-center my-5">
          <div
            className={getTabClass("visualisasi")}
            onClick={() => setActiveTab("visualisasi")}
          >
            <Image
              src={`/assets/Village/VillageMain/${role === "user" ? "visualisasi" : role === "admin" ? "visualisasiadmin" : "visualisasiauditor"}.svg`}
              width={23}
              height={20}
              alt="tabel"
            />
            <h3 className={`ml-2 font-semibold ${getTextColor(role)}`}>
              Visualisasi
            </h3>
          </div>

          <div
            className={getTabClass("table")}
            onClick={() => setActiveTab("table")}
          >
            <Image
              src={`/assets/Village/VillageMain/${role === "user" ? "table" : role === "admin" ? "tableadmin" : "tableauditor"}.svg`}
              width={23}
              height={20}
              alt="tabel"
            />
            <h3 className={`ml-2 font-semibold ${getTextColor(role)}`}>
              Data Tabel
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
              AI Summary
            </h3>
          </div>
        </div>
        {activeTab === "table" && role === "admin" && (
          <div className="flex gap-3">
            <Button
              className={`rounded-md ${editMode ? "bg-[#E27303] hover:bg-[#C25A00]" : "bg-blue-600 hover:bg-blue-700"} py-2 px-4 text-white font-semibold flex justify-center items-center cursor-pointer h-fit`}
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? (
                <Image
                  src="/assets/Village/VillageMain/setuju.svg"
                  className="mr-2"
                  alt=""
                  width={16}
                  height={16}
                />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-4 h-4 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                  />
                </svg>
              )}

              <p>{editMode ? "Simpan" : "Edit"}</p>
            </Button>
            {!editMode && (
              <Button className="rounded-md bg-[#5DAB2C] hover:bg-green-700 py-2 px-4 text-white font-semibold flex justify-center items-center cursor-pointer h-fit">
                <Image
                  src="/assets/Village/VillageMain/setuju.svg"
                  className="mr-2"
                  alt=""
                  width={16}
                  height={16}
                />
                <p>Finalisasi</p>
              </Button>
            )}
          </div>
        )}
      </div>

      {activeTab === "visualisasi" && (
        <BudgetVisualization
          village={village}
          role={role}
          budgetData={budgetData}
          year={year}
        />
      )}
      {activeTab === "table" && (
        <BudgetTable
          village={village}
          role={role}
          budgetData={budgetData}
          year={year}
        />
      )}

      {activeTab === "ai" && (
        <SummaryAi village={village} budgetData={budgetData} role={role} />
      )}
    </>
  );
}
