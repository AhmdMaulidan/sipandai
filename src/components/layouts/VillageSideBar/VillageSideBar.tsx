"use client";

import Search from "@/components/ui/Hero/Search";
import SideNav from "@/components/ui/Village/Sidebar/SideNav";
import VillageName from "@/components/ui/Village/Sidebar/VillageName";
import { useRouter } from "next/navigation";

export default function VillageSideBar({
  villageName,
  province,
  regency,
  subDistrict,
  role,
  id
}: {
  villageName: String;
  province: String;
  regency: string;
  subDistrict: String;
  role: any;
  id: string;
}) {
  const route = useRouter();

  const handleReport = () => {
    if (role === "auditor") {
      route.push("/reports");
    } else {
      route.push(`/reports/${id}`);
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
        <div className=" w-full lg:w-3/12">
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
            {id && (
              <SideNav
                title="Laporan"
                logo="laporan"
                arrow={null}
                onClick={handleReport}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
