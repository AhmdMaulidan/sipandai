// app/village/[name]/page.tsx

import { notFound } from "next/navigation";
import Desa from "@/components/pages/Desa";

export default async function Village({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  if (!name) {
    notFound(); 
  }

  return (
    <>
      <div className="bg-[#EEF0F2] min-h-screen pb-4">
        <Desa slug={name}></Desa>
      </div>
    </>
  );
}
