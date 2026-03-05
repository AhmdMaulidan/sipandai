import { prisma } from "@/lib/db";
import VillageMain from "../layouts/VillageMain/VillageMain";
import VillageSideBar from "../layouts/VillageSideBar/VillageSideBar";
import Footer from "../ui/Village/Footer/Footer";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { WrapperVillageProvider } from "../ui/Village/WrapperVillage";

export default async function Desa({ slug }: { slug: string }) {
  const village = await prisma.village.findUnique({
    where: {
      slug,
    },
  });
  if (!village) {
    notFound();
  }

  const session = await auth();

  return (
    <>
      <WrapperVillageProvider>
        <div className=" mx-3 md:mx-15 pt-10">
          <div className="flex flex-col lg:flex-row">
            <VillageSideBar
              id={session?.user.id || ""}
              villageName={village?.villageName || ""}
              province={village?.province || ""}
              regency={village?.regency || ""}
              subDistrict={village?.subDistrict || ""}
              role={session?.user.role || "user"}
              villageId={village.id}
            />
            <VillageMain village={village} slug={slug}></VillageMain>
          </div>
          <Footer></Footer>
        </div>
      </WrapperVillageProvider>
    </>
  );
}
