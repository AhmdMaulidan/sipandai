"use client";

import Image from "next/image";
import BudgetTable from "./BudgetTable";
import { useEffect, useState } from "react";
import SummaryAi from "./SummaryAi";
import { Village } from "@prisma/client";
import { BudgetPeriod } from "@/utils/types";
import { get } from "http";
import { getBorderColor, getTextColor } from "@/utils/colors";
import Button from "../../Navbar/Button";
import { postBudgetPeriod } from "@/action/postBudgetPeriod";

export default function TableMenu({
  role,
  semester,
  year,
  village,
}: {
  role: string;
  semester: number;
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
  // Use an AbortController to prevent setting state on unmounted components
  const controller = new AbortController();
  
  const initBudgetData = async () => {
    setLoading(true);
    setError(null);

    try {
      const url = `/api/villages/table?id=${village.id}&year=${year}&semester=${semester}`;
      
      // 1. Initial Fetch
      let response = await fetch(url, { signal: controller.signal });
      let result = await response.json();

      // 2. Logical Check: If data doesn't exist, create it.
      // Note: Use strict null/undefined checks.
      if (!result.data) {
        const postResponse = await postBudgetPeriod({
          periodName: `apdes semester ${semester} tahun ${year}`,
          year,
          semester,
          villageId: village.id
        });

        if (!postResponse.success) {
          throw new Error(postResponse.message || "Failed to initialize budget period");
        }

        // 3. Re-fetch after creation
        response = await fetch(url, { signal: controller.signal });
        result = await response.json();
      }

      setBudgetData(result.data);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err instanceof Error ? err.message : "An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  initBudgetData();

  // Cleanup to prevent memory leaks and race conditions
  return () => controller.abort();
}, [village.id, year, semester]);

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
          Tidak ada data anggaran untuk tahun {year} dan semester {semester}.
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
        <BudgetTable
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
