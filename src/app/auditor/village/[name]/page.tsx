import { notFound } from "next/navigation";
import Desa from "@/components/pages/Desa";
import ModalProvider from "@/components/ui/Village/ModalReport/ModalReport";

export default function Village({ params }: { params: { name: string } }) {
  const name = params.name;
  if (!name) {
    notFound();
  }

  return (
    <>
      <ModalProvider>
        <div className="bg-[#EEF0F2] min-h-screen pb-4">
          <Desa slug={name}></Desa>
        </div>
      </ModalProvider>
    </>
  );
}
