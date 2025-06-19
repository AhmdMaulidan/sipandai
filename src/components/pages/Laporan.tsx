import { auth } from "@/auth";
import ReportSusun from "../layouts/Report/TableLayout";
import Footer from "../ui/Village/Footer/Footer";
import HeaderReport from "../ui/Report/HeaderReport";
import TableLayout from "../layouts/Report/TableLayout";
import TableVillageLayout from "../layouts/Report/TableVillageLayout";

export default async function Laporan({ id }: { id?: string[] }) {
  const session = await auth();

  return (
    <div className=" mx-4 md:mx-15">
      <HeaderReport></HeaderReport>

      <h1 className="font-semibold text-2xl my-5">
        {id ? "Laporan Anda" : "Laporan Pengguna"}
      </h1>
      <TableLayout id={id} role={session?.user?.role!}></TableLayout>

      {session?.user?.role === "auditor" && (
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
