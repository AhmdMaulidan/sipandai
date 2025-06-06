import Search from "@/components/ui/Hero/Search";
import SideNav from "@/components/ui/Village/Sidebar/SideNav";
import VillageName from "@/components/ui/Village/Sidebar/VillageName";

export default function VillageSideBar() {
  return (
    <>
      <div className="w-3/12">
        <VillageName></VillageName>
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
          <SideNav title="Laporan" logo="laporan" arrow={null}></SideNav>
        </div>
      </div>
    </>
  );
}
