import { prisma } from "@/lib/db";
import VillageMain from "../layouts/VillageMain/VillageMain";
import VillageSideBar from "../layouts/VillageSideBar/VillageSideBar";
import Footer from "../ui/Village/Footer/Footer";
import { notFound } from "next/navigation";

export default async function Desa({slug}: {slug: string}) {
  const village = await prisma.village.findUnique({
    where:{
      slug
    }
  })
  if(!village){
    notFound();
  }

  return (
    <>
      <div className=" mx-15 pt-10">
        <div className="flex">
          <VillageSideBar 
            villageName={village?.villageName || ''} 
            province={village?.province || ''} 
            regency={village?.regency || ''} 
            subDistrict={village?.subDistrict || ''}
          />
          <VillageMain village={village} slug={slug}></VillageMain>
        </div>
        <Footer></Footer>
      </div>
    </>
  );
}
