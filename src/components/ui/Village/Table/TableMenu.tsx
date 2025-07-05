"use client";

import Image from "next/image";
import BudgetTable from "./BudgetTable";
import { useEffect, useState } from "react";
import SummaryAi from "./SummaryAi";
import { Village } from "@prisma/client";
import { BudgetPeriod } from "@/utils/types";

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
  const [underLine, setUnderLine] = useState(false);
  const [budgetData, setBudgetData] = useState<BudgetPeriod | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBudgetData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `/api/villages/table?id=${village.id}&year=${year}&month=${month}`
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
      <div className="flex gap-6 items-center my-5">
        <div
          className={`flex justify-center items-center border-b-3 ${
            role === "auditor" ? "border-[#0093DD]" : "border-[#08B786]"
          } cursor-pointer pb-0.5 ${
            underLine && "opacity-40 border-0 border-transparent"
          }`}
          onClick={() => setUnderLine(false)}
        >
          <Image
            src="/assets/Village/VillageMain/table.svg"
            width={23}
            height={20}
            alt="tabel"
          />
          <h3
            className={`ml-2 font-semibold ${
              role === "auditor" ? "text-[#0a6d98]" : "text-[#16604B]"
            }`}
          >
            Data Tabel
          </h3>
        </div>

        <div
          className={`flex justify-center items-center opacity-40 ${
            role === "auditor" ? "border-[#0093DD]" : "border-[#08B786]"
          } cursor-pointer pb-0.5 ${
            underLine && "border-b-3 border-[#08B786] opacity-100"
          }`}
          onClick={() => setUnderLine(true)}
        >
          <Image
            src="/assets/Village/VillageMain/ai.svg"
            width={20}
            height={20}
            alt="ai"
          />
          <h3
            className={`ml-2 font-semibold ${
              role === "auditor" ? "text-[#0a6d98]" : "text-[#16604B]"
            }`}
          >
            AI Summary
          </h3>
        </div>
      </div>

      {underLine ? (
        <SummaryAi village={village} budgetData={budgetData} role={role}></SummaryAi>
      ) : (
        <BudgetTable
          village={village}
          role={role}
          budgetData={budgetData}
          year={year}
        ></BudgetTable>
      )}
    </>
  );
}
