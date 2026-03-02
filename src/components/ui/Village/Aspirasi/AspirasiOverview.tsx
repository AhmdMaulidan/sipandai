import { Village, Aspiration } from "@prisma/client";
import Button from "../../Navbar/Button";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import AspirasiData from "./AspirasiData";
import AspirasiSection from "../TableAspirasi/AspirasiSection/AspirasiSection";
import { ModalAspirasiContext } from "../ModalReport/ModalAspirasi";
import { getTextColor } from "@/utils/colors";
import Swal from "sweetalert2";

export default function AspirasiOverview({
  village,
  role,
  session,
}: {
  village: Village;
  role: string;
  session: any;
}) {
  const route = useRouter();
  const { setModal } = useContext(ModalAspirasiContext);
  const [aspiration, setAspiration] = useState<Aspiration[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  //biar di filter berdasarkan status gak berubah
  let totalAspirasi = aspiration ? aspiration.length : 0
  let totalDitolak = aspiration ? aspiration.filter(a => a.status === "rejected").length : 0
  let totalSelesai = aspiration ? aspiration.filter(a => a.status === "completed").length : 0
  const getAspirasiData = async (status?: string | null) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/villages/aspiration?villageId=${village.id}&status=${status ? `&status=${status}` : ""}`);
      const result = await response.json();
      setAspiration(result.data);
    } catch (error) {
      setError('Failed to fetch aspirasi data');
      Swal.fire({
        icon: 'error',
        title: 'Gagal memuat data aspirasi',
        text: 'Terjadi kesalahan saat mengambil data aspirasi. Silakan coba lagi nanti.',
      });
    } finally {
      setLoading(false);
    }

  }

  useEffect(() => {
    getAspirasiData();

    let totalAspirasi = aspiration ? aspiration.length : 0
    let totalDitolak = aspiration ? aspiration.filter(a => a.status === "rejected").length : 0
    let totalSelesai = aspiration ? aspiration.filter(a => a.status === "completed").length : 0
  }, [village.id]);


  return (
    <>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 className={`font-bold text-3xl ${getTextColor(role)}`}>
            {role === "user" ? "Daftar Aspirasi Desa" : "Kelola Aspirasi Desa"}
          </h1>
          <p className="text-gray-600 text-lg mt-2">
            {role === "user"
              ? `Menampilkan usul dan saran Pembangunan dari Warga ${village.villageName}.`
              : "Pantau, kelola, dan tindak lanjuti aspirasi warga untuk pembangunan desa"}
          </p>
        </div>

        {role === "user" && (
          <Button
            className="rounded-md bg-[#5DAB2C] text-white py-2 px-4 font-semibold flex justify-center items-center w-44 cursor-pointer"
            onClick={
              session
                ? () => setModal(true)
                : () => {
                  route.push("/login");
                }
            }
          >
            <img
              src="/assets/Village/VillageMain/plus.svg"
              className="mr-2"
              alt=""
            />
            <p>Buat Aspirasi</p>
          </Button>
        )}
      </div>
      <div className="flex gap-5">
        <AspirasiData
          total={totalAspirasi}
          text="Total Aspirasti"
          colorText={role === "admin" ? "text-[#9A3412]" : "text-gray-700"}
          bgColor={role === "admin" ? "bg-[#FFF7ED]" : "bg-gray-200"}
        />
        <AspirasiData
          total={totalDitolak}
          text="Ditolak"
          colorText="text-red-600"
          bgColor="bg-[#F8E1E1]"
        />
        <AspirasiData
          total={totalSelesai}
          text="Selesai"
          colorText="text-[#5DAB2C]"
          bgColor="bg-[#F0F8E9]"
        />
      </div>
      <AspirasiSection role={role} village={village} />
    </>
  );
}
