import { notFound } from "next/navigation";
import { allowed } from "@/utils/pathname";
import { use } from "react";

export default function VillagePage({ params }: { params: any }) {
  const { name }: any = use(params);

  if (!allowed.includes(name)) {
    notFound();
  }

  return <div>Ini halaman desa {name}</div>;
}
