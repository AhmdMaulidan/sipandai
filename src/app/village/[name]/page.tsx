import { notFound } from "next/navigation";
import { allowed } from "@/utils/pathname";
import Desa from "@/components/pages/Desa";

export default function Village({ params }: { params: {name : string} }) {
  const name = params.name;

  if (!allowed.includes(name)) {
    notFound();
  }

  return (
    <>
      <div className="bg-[#EEF0F2] min-h-screen pb-4">
        <Desa></Desa>
      </div>
    </>
  );
}
