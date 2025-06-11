import { notFound } from "next/navigation";
import Desa from "@/components/pages/Desa";
import ModalInputProvider from "@/components/ui/Village/ModalReport/ModalInput";

export default function PemerintahVillage({
  params,
}: {
  params: { name: string };
}) {
  const name = params.name;
  if (!name) {
    notFound();
  }

  return (
    <>
      <ModalInputProvider>
        <div className="bg-[#EEF0F2] min-h-screen pb-4">
          <Desa slug={name}></Desa>
        </div>
      </ModalInputProvider>
    </>
  );
}
