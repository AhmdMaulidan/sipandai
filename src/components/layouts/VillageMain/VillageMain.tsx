import Komentar from "@/components/ui/Village/Komentar/Komentar";
import Overview from "@/components/ui/Village/Overview/Overview";
import TableMenu from "@/components/ui/Village/Table/TableMenu";

export default function VillageMain() {
  return (
    <>
      <div className="w-9/12">
        <div className="bg-white rounded-lg ml-4 py-3 px-7">
          <Overview></Overview>
          <TableMenu></TableMenu>
        </div>
        <div className="ml-7 mt-7">
          <Komentar></Komentar>
        </div>
      </div>
    </>
  );
}
