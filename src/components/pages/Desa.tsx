import VillageMain from "../layouts/VillageMain/VillageMain";
import VillageSideBar from "../layouts/VillageSideBar/VillageSideBar";
import Footer from "../ui/Village/Footer/Footer";

export default function Desa() {
  return (
    <>
      <div className=" mx-15 pt-10">
        <div className="flex">
          <VillageSideBar></VillageSideBar>
          <VillageMain></VillageMain>
        </div>
        <Footer></Footer>
      </div>
    </>
  );
}
