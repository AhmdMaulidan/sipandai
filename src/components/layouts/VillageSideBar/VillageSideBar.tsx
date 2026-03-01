"use client";

import Search from "@/components/ui/Hero/Search";
import SideNav from "@/components/ui/Village/Sidebar/SideNav";
import VillageName from "@/components/ui/Village/Sidebar/VillageName";
import { useWrapperVillage } from "@/components/ui/Village/WrapperVillage";
import { getBorderColor, getTextColor } from "@/utils/colors";
import { useRouter } from "next/navigation";
import { useContext } from "react";

export default function VillageSideBar({
  villageName,
  province,
  regency,
  subDistrict,
  role,
  id,
}: {
  villageName: String;
  province: String;
  regency: string;
  subDistrict: String;
  role: any;
  id: string;
}) {
  const route = useRouter();
  const { activeTab, setActiveTab } = useWrapperVillage();

  const handleReport = () => {
    if (role === "auditor") {
      route.push("/reports");
    } else {
      route.push(`/reports/${id}`);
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
            <div>Kolom Rekomendasi AI</div>
          )}
        </div>
      </div>
    </>
  );
}
