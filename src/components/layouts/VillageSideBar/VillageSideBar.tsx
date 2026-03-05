"use client";

import Search from "@/components/ui/Hero/Search";
import SideNav from "@/components/ui/Village/Sidebar/SideNav";
import VillageName from "@/components/ui/Village/Sidebar/VillageName";
import { useWrapperVillage } from "@/components/ui/Village/WrapperVillage";
import { getBorderColor, getTextColor } from "@/utils/colors";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface RecommendationItem {
  kategori: string;
  anggaranSaatIni: number;
  rekomendasiAnggaran: number;
  perubahan: string;
  persentasePerubahan: number;
  alasan: string;
}

function formatRupiah(num: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

export default function VillageSideBar({
  villageName,
  province,
  regency,
  subDistrict,
  role,
  id,
  villageId,
}: {
  villageName: String;
  province: String;
  regency: string;
  subDistrict: String;
  role: any;
  id: string;
  villageId?: string;
}) {
  const route = useRouter();
  const { activeTab, setActiveTab } = useWrapperVillage();
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleReport = () => {
    if (role === "auditor") {
      route.push("/reports");
    } else {
      route.push(`/reports/${id}`);
    }
  };

  const fetchRecommendation = async () => {
    if (!villageId) return;
    setLoading(true);
    setError("");
    setRecommendations([]);
    setSummary("");

    try {
      const res = await fetch(
        `/api/villages/AI/recommendation?villageId=${villageId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Gagal mendapatkan rekomendasi");
      }

      const data = await res.json();
      setRecommendations(data.rekomendasi || []);
      setSummary(data.ringkasan || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mendapatkan rekomendasi");
    } finally {
      setLoading(false);
    }
  };

  const getChangeColor = (change: string) => {
    switch (change.toLowerCase()) {
      case "naik": return "text-green-600";
      case "turun": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getChangeIcon = (change: string) => {
    switch (change.toLowerCase()) {
      case "naik": return "↑";
      case "turun": return "↓";
      default: return "→";
    }
  };

  return (
    <>
      <div className=" w-full lg:w-3/12">
        <VillageName
          villageName={villageName || ""}
          province={province || ""}
          regency={regency || ""}
          subDistrict={subDistrict || ""}
          text_color={`${getTextColor(role)}`}
          image={`/assets/Village/${
            role === "user"
              ? "maps.svg"
              : role === "admin"
                ? "adminmap.svg"
                : "auditormap.svg"
          }`}
        />
        {role != "admin" ? (
          <div className="mt-7">
            <Search role={role}></Search>
          </div>
        ) : null}
        <div>
          <h1 className="font-bold text-2xl my-5">Subjek</h1>

          <SideNav
            title="Anggaran & Realisasi Desa"
            logo={`anggaran${role === "admin" ? "admin" : role === "auditor" ? "auditor" : ""}`}
            arrow={
              activeTab === "anggaran" ? "/assets/Village/arrowright.svg" : null
            }
            border={
              activeTab === "anggaran"
                ? `${getBorderColor(role)} border-2`
                : "border-transparent "
            }
            onClick={() => setActiveTab("anggaran")}
          />

          <SideNav
            title="Aspirasi & Keluhan Warga"
            logo={`aspirasi${role === "admin" ? "admin" : role === "auditor" ? "auditor" : ""}`}
            arrow={
              activeTab === "aspirasi" ? "/assets/Village/arrowright.svg" : null
            }
            border={
              activeTab === "aspirasi"
                ? `${getBorderColor(role)} border-2`
                : "border-transparent "
            }
            onClick={() => setActiveTab("aspirasi")}
          />

          {role != "admin" ? (
            <SideNav
              title={
                role === "auditor" ? "Laporan Masyarakat" : "Histori Laporan"
              }
              logo="laporan"
              arrow={null}
              onClick={() => {
                handleReport();
              }}
            />
          ) : (
            <div className="rounded-lg bg-white pt-4 px-4 pb-4">
              {/* Header */}
              <div className="flex items-center gap-2 mb-3">
                <Image
                  src="/assets/Village/VIllageMain/shurikenadmin.svg"
                  alt="logo"
                  width={32}
                  height={32}
                />
                <h1 className={`text-lg font-bold ${getTextColor(role)}`}>
                  Rekomendasi Anggaran
                </h1>
              </div>

              {/* Initial state */}
              {!loading && !summary && !error && (
                <p className="text-sm text-gray-500 mb-3">
                  Analisis data historis anggaran dan dapatkan rekomendasi alokasi budget untuk periode berikutnya.
                </p>
              )}

              {/* Loading */}
              {loading && (
                <div className="flex items-center gap-2 py-4 justify-center">
                  <div className="w-5 h-5 border-2 border-[#E27303] border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-sm text-gray-500">Menganalisis data anggaran...</p>
                </div>
              )}

              {/* Error */}
              {error && !loading && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {/* Results */}
              {summary && !loading && (
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {/* Summary */}
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                    <p className="text-sm text-gray-700 leading-relaxed">{summary}</p>
                  </div>

                  {/* Recommendation cards */}
                  {recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className="border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="text-sm font-semibold text-gray-800 leading-tight">
                          {rec.kategori}
                        </h3>
                        <span className={`text-xs font-bold whitespace-nowrap ${getChangeColor(rec.perubahan)}`}>
                          {getChangeIcon(rec.perubahan)} {rec.persentasePerubahan}%
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-1.5">
                        <span>{formatRupiah(rec.anggaranSaatIni)}</span>
                        <span>→</span>
                        <span className={`font-semibold ${getChangeColor(rec.perubahan)}`}>
                          {formatRupiah(rec.rekomendasiAnggaran)}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 leading-relaxed">
                        {rec.alasan}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Button */}
              <button
                onClick={fetchRecommendation}
                disabled={loading}
                className={`mt-3 w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  loading
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#E27303] hover:bg-[#C25A00] text-white shadow-sm"
                }`}
              >
                {loading
                  ? "Memproses..."
                  : summary
                    ? "Muat Ulang Rekomendasi"
                    : "Dapatkan Rekomendasi AI"}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
