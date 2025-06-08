"use client";

import Search from "@/components/ui/Hero/Search";
import SideNav from "@/components/ui/Village/Sidebar/SideNav";
import VillageName from "@/components/ui/Village/Sidebar/VillageName";
import { useRouter } from "next/navigation";

export default function VillageSideBar({villageName,province,regency,subDistrict}: {villageName: String, province: String , regency:string, subDistrict: String}) {
  const route = useRouter();

  const handleReport = () => {
    route.push("/reports/1");
  };

  return (
    <>
      <div className="w-3/12">
         <VillageName 
            villageName={villageName || ''} 
            province={province || ''} 
            regency={regency || ''} 
            subDistrict={subDistrict || ''}
          />
        <div className="mt-7">
          <Search></Search>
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
    </>
  );
}
