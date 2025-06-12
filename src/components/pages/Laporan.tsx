import ReportSusun from "../layouts/Report/ReportLayout";
import Footer from "../ui/Village/Footer/Footer";

export default function Laporan({ id }: { id?: string[] }) {
  return (
    <div className=" mx-15 pt-10">
      <ReportSusun id={id}></ReportSusun>
      <Footer></Footer>
    </div>
  );
}
