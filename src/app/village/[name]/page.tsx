import { notFound } from "next/navigation";
import { allowed } from "@/utils/pathname";
import { use } from "react";
import Desa from "@/components/pages/Desa";

export default function Village({ params }: { params: any }) {
  const { name }: any = use(params);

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
