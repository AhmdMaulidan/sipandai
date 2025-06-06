import Image from "next/image";
import Button from "../../Navbar/Button";
import BudgetTable from "./BudgetTable";

export default function TableMenu() {
  return (
    <>
    <div className="flex gap-6 items-center my-5">
      <div className="flex justify-center items-center">
        <Image
          src="/assets/Village/VillageMain/table.svg"
          width={23}
          height={20}
          alt="tabel"
        />
        <h3 className="ml-2 font-semibold text-[#16604B]">Data Tabel</h3>
      </div>

      <div className="flex justify-center items-center opacity-40">
        <Image
          src="/assets/Village/VillageMain/ai.svg"
          width={20}
          height={20}
          alt="ai"
        />
        <h3 className="ml-2 font-semibold text-[#16604B]">AI Summary</h3>
      </div>
    </div>
    
    <BudgetTable></BudgetTable>
    </>
  );
}
