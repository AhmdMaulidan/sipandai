"use client";
import Loading from "@/app/loading";
import Search from "@/components/ui/Hero/Search";
import Square from "@/components/ui/Hero/Square";
import { getBgColor } from "@/utils/colors";
import { Village } from "@/utils/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Hero({
  role,
  statistik,
  title,
  villages,
}: {
  role: string;
  statistik: any;
  title: any;
  villages?: string[];
}) {
  const route = useRouter();
  const [village, setVillages] = useState<Village>();
  const [isLoading, setIsLoading] = useState(true);

  const handleClick = () => {
    route.push(`/village/${(villages ?? [])[0] || "sungai-pinang"}`);
  };

  const villageReportClick = () => {
    route.push(`/reports`);
  };

  useEffect(() => {
    const fetchVillages = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `/api/villages?include=${(villages ?? [])[0] || "bati-bati"}`,
        );
        const data = await response.json();
        setVillages(data);
      } catch (error) {
        console.error("Error fetching villages:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVillages();
  }, [villages]);

  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      {role === "admin" && village && (
        <main
          className={`bg-gradient-to-b ${getBgColor(
            role,
          )} to-white h-[75vh] pt-10 transition-all duration-700 ease-in-out`}
        >
          <div className="flex justify-center items-center mt-8 gap-3">
            <Image
              src={"/assets/Navbar/map.svg"}
              alt="logo"
              width={25}
              height={0}
            ></Image>
            <h1 className="text-4xl font-bold text-white text-center tracking-wide">
              {village.villageName}
            </h1>
          </div>
          <p className="text-lg font-semibold text-gray-100 text-center mt-4 tracking-wide">
            Kecamatan {village.subDistrict}, Kabupaten {village.regency},
            Provinsi {village.province}
          </p>
          <div className="flex justify-center gap-9 mt-12">
            <Square
              countEnd={statistik[0]}
              title={title[0]}
              image="admindirect"
              hexa="text-[#E27303]"
              onClick={handleClick}
            />
            <Square
              countEnd={statistik[1]}
              title={title[1]}
              hexa="text-[#E27303]"
              image="adminchart"
            />
            <Square
              countEnd={statistik[2]}
              title={title[2]}
              hexa="text-[#E27303]"
              image="adminmoney"
            />
            <Square
              countEnd={statistik[3]}
              title={title[3]}
              image="adminbag"
              hexa="text-[#E27303]"
            />
          </div>
        </main>
      )}

      {role === "auditor" && (
        <main
          className={`bg-gradient-to-b ${getBgColor(
            role,
          )} to-white h-[75vh] pt-10 transition-all duration-700 ease-in-out`}
        >
          <div className="mx-auto w-[38%]">
            <Search role={role} />
          </div>
          <h1 className="text-4xl font-bold text-white text-center mt-8 tracking-wide">
            Audit Anggaran dan Realisasi Dana Desa
          </h1>
          <div className="flex justify-center gap-9 mt-12">
            <Square
              countEnd={statistik[0]}
              title={title[0]}
              image="auditorceklis"
              hexa="text-[#1177A7]"
            />
            <Square
              countEnd={statistik[2]}
              title={title[2]}
              image="auditorhourglass"
              hexa="text-[#1177A7]"
            />
            <Square
              countEnd={statistik[1]}
              title={title[1]}
              image="auditortelat"
              hexa="text-[#1177A7]"
              onClick={villageReportClick}
            />
            <Square
              countEnd={statistik[3]}
              title={title[3]}
              image="auditorlapor"
              hexa="text-[#1177A7]"
            />
          </div>
        </main>
      )}

      {role != "admin" && role != "auditor" && (
        <main
          className={`bg-gradient-to-b ${getBgColor(
            role,
          )} to-white h-[75vh] pt-10 transition-all duration-700 ease-in-out`}
        >
          <div className="mx-auto w-[80%] md:w-[50%] lg:w-[38%]">
            <Search />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl p-2 font-bold text-white text-center mt-8 sm:tracking-wide">
            Rekap Dana Desa Nasional Tahun 2025
          </h1>
          <div className="flex justify-center flex-wrap gap-9 mt-12">
            <Square
              countEnd={83971}
              title={title[0]}
              image="home"
              hexa="text-[#16604B]"
            />
            <Square
              countEnd={71}
              title={title[1]}
              image="chart"
              hexa="text-[#16604B]"
            />
            <Square
              countEnd={131}
              title={title[2]}
              image="money"
              hexa="text-[#16604B]"
            />
            <Square
              countEnd={246}
              title={title[3]}
              image="bag"
              hexa="text-[#16604B]"
            />
          </div>
        </main>
      )}
    </>
  );
}
