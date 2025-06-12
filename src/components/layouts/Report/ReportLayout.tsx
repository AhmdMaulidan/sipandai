import HeaderReport from "@/components/ui/Report/HeaderReport";
import TableReport from "@/components/ui/Report/TableReport";

export default function ReportSusun({id}: {id?: string[]}) {
  return (
    <>
      <HeaderReport id={id}></HeaderReport>
      <TableReport id={id}></TableReport>
    </>
  );
}
