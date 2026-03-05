import { auth } from "@/auth";
import Footer from "../ui/Village/Footer/Footer";
import HeaderReport from "../ui/Report/HeaderReport";
import TableLayout from "../layouts/Report/TableLayout";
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
        prove: true,
      },
    });
  } else if (role === "auditor") {
    laporan = await prisma.laporan.findMany({
      include: {
        user: true,
        village: true,
        prove: true,
      },
    });
  }

  return (
    <div className=" mx-4 md:mx-15 min-h-screen flex flex-col">
      <HeaderReport></HeaderReport>

      <div className="my-8">
        <h1 className="font-bold text-3xl text-gray-900">
          {id ? "Laporan Anda" : "Laporan Masyarakat"}
        </h1>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          {id
            ? "Pantau status dan riwayat laporan yang telah Anda kirimkan."
            : "Daftar seluruh laporan dari masyarakat."}
        </p>
      </div>
      <div className="flex-grow mb-10">
        <TableLayout
          id={id}
          laporanData={laporan as any}
          role={session.user.role!}
        />
      </div>
      <Footer></Footer>
    </div>
  );
}
