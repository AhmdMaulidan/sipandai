import Button from "@/components/ui/Navbar/Button";
import { Aspiration } from "@prisma/client";
import Image from "next/image";
import { useState } from "react";

export default function AspirasiCard({
  role,
  aspiration,
}: {
  role: string;
  aspiration: any;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const fullText = aspiration.recomendation ? aspiration.recomendation : "";
  return (
    <>
      <div className="bg-gray-50 border-2 border-gray-200 p-5 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300">
        <div className="flex gap-3 mb-5 items-center">
          <p className="text-[#0093DD] font-bold text-sm bg-[#E8F7FF] py-1 px-3 rounded-md">
            ASPIRASI
          </p>
          {
            // tinjau or selesai
            <>
              {aspiration.status == "disetujui" && (
                <div className="flex bg-[#e7f1df] py-1 px-3 gap-2 rounded-md items-center border-2 border-[#c3e0b8]">
                  <Image
                    src="/assets/Village/VillageMain/selesai.svg"
                    width={20}
                    height={20}
                    alt="ai"
                  />
                  <p className="text-[#278E5B] font-bold text-sm ">Selesai</p>
                </div>
              )}

              {role === "admin" && (
                <div className="flex bg-[#FFF7ED] py-1 px-3 gap-2 rounded-md items-center border-2 border-[#f8c78c]">
                  <p className="text-[#E27303] font-bold text-sm ">Ditinjau</p>
                </div>
              )}

              {aspiration.status == "ditolak" && (
                <div className="flex bg-[#F8E1E1] py-1 px-3 gap-2 rounded-md items-center border-2 border-[#f8c78c]">
                  <p className="text-red-600 font-bold text-sm ">Ditolak</p>
                </div>
              )}
            </>
          }
          <p className="font-semibold text-gray-500 text-sm">10 Januari 2026</p>
        </div>

        <h1 className="font-bold text-2xl uppercase">{aspiration.title}</h1>
        <p className="text-gray-500 font-semibold italic">
          {isExpanded ? fullText : `${fullText.substring(0, 60)}...`}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-blue-500 hover:text-blue-700 ml-1 text-sm font-semibold not-italic"
          >
            {isExpanded ? "Lihat lebih sedikit" : "Lihat selengkapnya"}
          </button>
        </p>
        <div className="flex justify-between">
          <div className="flex gap-2 items-center mt-5">
            <Image
              src={`/assets/Village/${role === "user" ? "maps" : role === "admin" ? "adminmap" : "auditormap"}.svg`}
              width={15}
              height={15}
              alt="ai"
            />
            <span className="text-gray-500 font-semibold uppercase">
              {aspiration.location}
            </span>
            <div className="mx-3"></div>
            {role === "admin" && (
              <>
                <Image
                  src={`/assets/Village/VillageMain/useradmin.svg`}
                  width={27}
                  height={27}
                  alt="ai"
                />
                <span className="text-gray-500 font-semibold uppercase">
                  {aspiration.user.name}
                </span>
              </>
            )}
          </div>
          {role === "admin" && ( // dan belum ditolak atau selesai maka munculkan ini
            <div className="flex gap-2 items-center mt-5">
              <Button className="rounded-md bg-[#F8E1E1] hover:bg-[#f0c8c8] py-2 px-3 font-semibold flex justify-center items-center w-36 cursor-pointer">
                <Image
                  src="/assets/Village/VillageMain/tolak.svg"
                  className="mr-1"
                  alt=""
                  width={25}
                  height={25}
                />
                <p className="text-red-600 font-bold">Tolak</p>
              </Button>
              <Button className="rounded-md bg-[#08B786] hover:bg-[#068c67] py-2 px-3 font-semibold flex justify-center items-center w-36 cursor-pointer">
                <Image
                  src="/assets/Village/VillageMain/setuju.svg"
                  className="mr-2"
                  alt=""
                  width={25}
                  height={25}
                />
                <p className="text-white font-bold">Selesai</p>
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
