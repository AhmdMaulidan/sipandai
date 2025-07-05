import { auth } from "@/auth";
import Footer from "../ui/Village/Footer/Footer";
import HeaderReport from "../ui/Report/HeaderReport";
import TableLayout from "../layouts/Report/TableLayout";
import TableVillageLayout from "../layouts/Report/TableVillageLayout";
import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function Laporan({
  id,
  role,
}: {
  id?: string[];
  role: string;
}) {
  const session = await auth();
  let laporan: any[] = [];
  if (!session) {
    return notFound();
  }
  if (!id && role == "user") {
    return notFound();
  }
  if (role !== "user" && role !== "auditor") {
    return notFound();
  }
  if (role === "user") {
    laporan = await prisma.laporan.findMany({
      where: {
        userId: session?.user.id,
      },
      include: {
        user: true,
        village: true,
      },
    });
  }
  if (role === "auditor") {
    laporan = await prisma.laporan.findMany({
      include: {
        user: true,
        village: true
      },
    });
  }

  return (
    <div className=" mx-4 md:mx-15">
      <HeaderReport></HeaderReport>

      <h1 className="font-semibold text-2xl my-5">
        {id ? "Laporan Anda" : "Laporan Pengguna"}
      </h1>
      <TableLayout
        id={id}
        laporanData={laporan as any}
        role={session.user.role!}
      ></TableLayout>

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
