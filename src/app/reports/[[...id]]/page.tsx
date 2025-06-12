import Laporan from "@/components/pages/Laporan";

export default async function Report({
  params,
}: {
  params: Promise<{ id?: string[] }>;
}) {
  const { id } = await params;
  console.log(id);
  return (
    <div className="bg-[#EEF0F2] min-h-[95vh] pb-4">
      <Laporan id={id}></Laporan>
    </div>
  );
}
