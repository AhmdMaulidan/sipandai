"use client";

import Image from "next/image";
import BudgetTable from "./BudgetTable";
import { useEffect, useState } from "react";
import SummaryAi from "./SummaryAi";
import { Village } from "@prisma/client";
import { BudgetPeriod } from "@/utils/types";
import { get } from "http";
import { getBorderColor, getTextColor } from "@/utils/colors";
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
