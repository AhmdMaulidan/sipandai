"use client";

import Search from "@/components/ui/Hero/Search";
import SideNav from "@/components/ui/Village/Sidebar/SideNav";
import VillageName from "@/components/ui/Village/Sidebar/VillageName";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function VillageSideBar({
  villageName,
  province,
  regency,
  subDistrict,
}: {
  villageName: String;
  province: String;
  regency: string;
  subDistrict: String;
}) {
  const route = useRouter();
  const { data, status } = useSession();

  const role = data?.user?.role;

  const handleReport = () => {
    if (role === "auditor") {
      route.push("/reports");
    } else {
      route.push("/reports/1");
    }
  };

  return (
    <>
      {role === "admin" && (
        <div className="w-3/12">
          <VillageName
            villageName={villageName || ""}
            province={province || ""}
            regency={regency || ""}
            subDistrict={subDistrict || ""}
            text_color={"text-[#E27303]"}
            image="/assets/Village/adminmap.svg"
          />
          <div>
            <h1 className="font-bold text-2xl my-5">Keuangan</h1>
            <SideNav
              title="Laporan APDes"
              logo="adminriwayatlaporan"
              arrow={null}
            ></SideNav>
          </div>
        </div>
      )}

      {role !== "admin" && (
        <div className="w-3/12">
          <VillageName
            villageName={villageName || ""}
            province={province || ""}
            regency={regency || ""}
            subDistrict={subDistrict || ""}
            text_color={`${
              role === "auditor" ? "text-[#0093DD]" : "text-[#16604B]"
            }`}
            image={`/assets/Village/${
              role === "auditor" ? "auditormap.svg" : "maps.svg"
            }`}
          />
          <div className="mt-7">
            <Search role={role}></Search>
          </div>
          <div>
            <h1 className="font-bold text-2xl my-5">Subjek</h1>
            <SideNav
              title="Anggaran & Realisasi Desa"
              logo="anggaran"
              arrow="/assets/Village/arrowright.svg"
            ></SideNav>
            <SideNav
              title="Laporan"
              logo="laporan"
              arrow={null}
              onClick={handleReport}
            ></SideNav>
          </div>
        </div>
      )}
    </>
  );
}
