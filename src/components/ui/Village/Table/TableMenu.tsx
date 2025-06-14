"use client";

import Image from "next/image";
import BudgetTable from "./BudgetTable";
import { useState } from "react";
import SummaryAi from "./SummaryAi";
import { Village } from "@prisma/client";

export default function TableMenu({ role,month,year,village }: { role: string , month : number , year: number, village:Village}) {
  const [underLine, setUnderLine] = useState(false);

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

      {underLine ? <SummaryAi role={role}></SummaryAi> : <BudgetTable month={month} year={year} village={village} role={role}></BudgetTable>}
    </>
  );
}
