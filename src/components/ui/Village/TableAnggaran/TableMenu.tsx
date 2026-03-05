"use client";

import Image from "next/image";
import BudgetTable from "./BudgetTable";
import BudgetVisualization from "./BudgetVisualization";
import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import SummaryAi from "./SummaryAi";
import { Village } from "@prisma/client";
import { BudgetPeriod } from "@/utils/types";
import { getBorderColor, getTextColor } from "@/utils/colors";
import Button from "../../Navbar/Button";
import { postBudgetPeriod } from "@/action/postBudgetPeriod";
import LoadingSpinner from "../../component/loading";
import AdminInputTable from "./Admin/AdminInputTable";
import AdminTemplateTable from "./Admin/AdminTemplateTable";
import { finalizeBudget } from "@/action/updateBudgetItem";
import { deleteBudgetPeriod } from "@/action/deleteBudgetPeriod";
import Swal from "sweetalert2";

export default function TableMenu({
  role,
  semester,
  year,
  village,
  autoTemplateEdit,
  onTemplateEditDone,
  onTemplateDeleted,
}: {
  role: string;
  semester: number;
  year: number;
  village: Village;
  autoTemplateEdit?: boolean;
  onTemplateEditDone?: () => void;
  onTemplateDeleted?: () => void;
}) {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<"visualisasi" | "table" | "ai">(
    role === "admin" ? "table" : "visualisasi",
  );
  const [budgetData, setBudgetData] = useState<BudgetPeriod | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [templateEditMode, setTemplateEditMode] = useState(false);

  // Auto-enter template edit mode after template creation
  useEffect(() => {
    if (autoTemplateEdit && budgetData && !loading) {
      setTemplateEditMode(true);
      setActiveTab("table");
      onTemplateEditDone?.();
    }
  }, [autoTemplateEdit, budgetData, loading]);
  

  const refreshBudgetData = async () => {
    try {
      const url = `/api/villages/table?id=${village.id}&year=${year}&semester=${semester}`;
      const response = await fetch(url);
      const result = await response.json();
      setBudgetData(result.data);
    } catch (err) {
      console.error("Error refreshing budget data:", err);
    }
  };

  useEffect(() => {

    const initBudgetData = async () => {
      setLoading(true);
      setError(null);

      try {
        const url = `/api/villages/table?id=${village.id}&year=${year}&semester=${semester}`;
        
        // 1. Initial Fetch
        let response = await fetch(url);
        let result = await response.json();

        if (!result.data && role === "admin" && semester != 3) {
          const postResponse = await postBudgetPeriod({
            periodName: `apdes semester ${semester} tahun ${year}`,
            year,
            semester,
            villageId: village.id
          });

          if (!postResponse.success) {
            throw new Error(postResponse.message || "Failed to initialize budget period");
          }
          response = await fetch(url);
          result = await response.json();
        }

        setBudgetData(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unexpected error occurred");
        throw err;
      } finally {
        setLoading(false);
      }
    };

    initBudgetData();
  }, [village.id, year, semester, pathname]);





  const finalizeBudgetPeriod = async () => {
      await Swal.fire({
      title: "Apakah Anda yakin?",
      text: "Apakah Anda ingin menyelesaikan periode anggaran ini?",
      icon: "question",
      showCancelButton: true,
      showLoaderOnConfirm: true,
      confirmButtonColor: "#5DAB2C",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, selesaikan!",
      cancelButtonText: "Tidak, batalkan!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const finalizeResponse = await finalizeBudget({
            budgetPeriodId: budgetData?.id || ""
          });
          if (!finalizeResponse.success) {
            throw new Error(finalizeResponse.error || "Failed to finalize budget period");
          }
          Swal.fire("Success", "Budget period finalized successfully", "success");
        } catch (error) {
          Swal.fire("Error", "Failed to finalize budget period", "error");
        } finally {
          setLoading(true);
          try {
            const url = `/api/villages/table?id=${village.id}&year=${year}&semester=${semester}`;
            const response = await fetch(url);
            const result = await response.json();
            setBudgetData(result.data);
          } catch (err) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred");
          } finally {
            setLoading(false);
          }
        }
      }
    })

  }

  const getTabClass = (tabName: "visualisasi" | "table" | "ai") => {
    const isActive = activeTab === tabName;
    const activeBorderColor = getBorderColor(role);

    return `flex justify-center items-center cursor-pointer pb-0.5 border-b-3 transition-all duration-200 ${isActive
      ? `${activeBorderColor} opacity-100`
      : "border-transparent opacity-40 hover:opacity-70"
      }`;
  };

  if (loading) {
    return <LoadingSpinner />;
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
          {role !== "admin" && (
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
          )}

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

          {role !== "admin" && (
            <div
              className={getTabClass("ai")}
              onClick={() => setActiveTab("ai")}
            >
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
          )}
        </div>
        {activeTab === "table" && role === "admin" && !budgetData?.isActive && !templateEditMode && (
          <div className="flex gap-3">
            <Button
              className="rounded-md bg-[#E27303] hover:bg-[#C25A00] py-2 px-4 text-white font-semibold flex justify-center items-center cursor-pointer h-fit"
              onClick={() => { setTemplateEditMode(true); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
              <p>Edit Template</p>
            </Button>
            <Button 
              onClick={finalizeBudgetPeriod}
              className="rounded-md bg-[#5DAB2C] hover:bg-green-700 py-2 px-4 text-white font-semibold flex justify-center items-center cursor-pointer h-fit"
            >
              <Image
                src="/assets/Village/VillageMain/setuju.svg"
                className="mr-2"
                alt=""
                width={16}
                height={16}
              />
              <p>Finalisasi</p>
            </Button>
            <Button
              onClick={async () => {
                const result = await Swal.fire({
                  title: "Hapus Template?",
                  text: `Template tahun ${year} semester ${semester} akan dihapus beserta semua data anggarannya. Tindakan ini tidak dapat dibatalkan.`,
                  icon: "warning",
                  showCancelButton: true,
                  confirmButtonColor: "#d33",
                  cancelButtonColor: "#6B7280",
                  confirmButtonText: "Ya, hapus!",
                  cancelButtonText: "Batal",
                });
                if (result.isConfirmed && budgetData) {
                  const deleteResult = await deleteBudgetPeriod(budgetData.id, village.slug || village.id);
                  if (deleteResult.success) {
                    setBudgetData(null);
                    onTemplateDeleted?.();
                    Swal.fire({ icon: "success", title: "Berhasil", text: "Template berhasil dihapus", timer: 1500, showConfirmButton: false });
                  } else {
                    Swal.fire({ icon: "error", title: "Gagal", text: "Gagal menghapus template" });
                  }
                }
              }}
              className="rounded-md bg-red-600 hover:bg-red-700 py-2 px-4 text-white font-semibold flex justify-center items-center cursor-pointer h-fit"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
              </svg>
              <p>Hapus Template</p>
            </Button>
          </div>
        )}
        {activeTab === "table" && role === "admin" && budgetData?.isActive && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-300 rounded-lg px-4 py-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            <span className="text-green-700 font-semibold text-sm">Terfinalisasi</span>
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
      {activeTab === "table" && role !== "admin" && (
        <BudgetTable
          village={village}
          role={role}
          budgetData={budgetData}
          year={year}
        />
      )}

      {activeTab === "table" && role === "admin" && (
        templateEditMode ? (
          <AdminTemplateTable table={budgetData} setEditMode={(mode: boolean) => setTemplateEditMode(mode)} onSaved={refreshBudgetData} />
        ) : (
          <BudgetTable
            village={village}
            role={role}
            budgetData={budgetData}
            year={year}
          />
        )
      )}


      {activeTab === "ai" && role !== "admin" && (
        <SummaryAi village={village} budgetData={budgetData} role={role} />
      )}
    </>
  );
}
