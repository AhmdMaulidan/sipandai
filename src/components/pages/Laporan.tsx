import { auth } from "@/auth";
import Footer from "../ui/Village/Footer/Footer";
import HeaderReport from "../ui/Report/HeaderReport";
import TableLayout from "../layouts/Report/TableLayout";
import TableVillageLayout from "../layouts/Report/TableVillageLayout";
import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function Laporan({ id,role }: { id?: string[], role:string }) {
  const session = await auth();
  if(!id && role == "user"){
    return notFound();
  }
  const laporan = await prisma.laporan.findMany({
    where: {
      userId: session?.user.id,
    },
    include:{
      village: true
    }
  });
  if (!session) {
    return (
      <div className="bg-[#EEF0F2] min-h-[95vh] pb-4">
        <h1 className="text-center text-2xl font-semibold mt-10">
          Silakan masuk untuk melihat laporan Anda
        </h1>
      </div>
    );
  }
  if (!session?.user.id) {
    return (
      <div className="bg-[#EEF0F2] min-h-[95vh] pb-4">
        <h1 className="text-center text-2xl font-semibold mt-10">
          Silakan masuk untuk melihat laporan Anda
        </h1>
      </div>
    );
  }
  if (!session.user.role) {
    return (
      <div className="bg-[#EEF0F2] min-h-[95vh] pb-4">
        <h1 className="text-center text-2xl font-semibold mt-10">
          Silakan masuk untuk melihat laporan Anda
        </h1>
      </div>
    );
  }
  return (
    <div className=" mx-4 md:mx-15">
      <HeaderReport></HeaderReport>

      <h1 className="font-semibold text-2xl my-5">
        {id ? "Laporan Anda" : "Laporan Pengguna"}
      </h1>
      <TableLayout id={id} laporanData={laporan as any} role={session.user.role}></TableLayout>

      {session.user.role === "auditor" && (
        <>
          <h1 className="font-semibold text-2xl my-5">
            Laporan Desa Terlambat Submit Laporan
          </h1>
          <TableVillageLayout></TableVillageLayout>
        </>
      )}
      <Footer></Footer>
    </div>
  );
}
