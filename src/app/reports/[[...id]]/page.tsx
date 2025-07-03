import { auth } from "@/auth";
import Laporan from "@/components/pages/Laporan";
import { notFound } from "next/navigation";

export default async function Report({
  params,
}: {
  params: Promise<{ id?: string[] }>;
}) {
  const session = await auth();
  const { id } = await params;

  if (!session?.user.id || !session.user.role) {
    return (
      notFound
    );
  }
  return (
    <div className="bg-[#EEF0F2] min-h-[95vh] pb-4">
      <Laporan id={id} role={session.user.role}></Laporan>
    </div>
  );
}
