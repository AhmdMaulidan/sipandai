"use client";
import Search from "@/components/ui/Hero/Search";
import Square from "@/components/ui/Hero/Square";
import getBgColor from "@/utils/colors";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export default function Hero({
  role,
  statistik,
  title,
}: {
  role: string;
  statistik: any;
  title: any;
}) {
  const route = useRouter();
  const { data, status, update } = useSession();
  const hasRefreshed = useRef(false);
  useEffect(() => {
    if (status !== "loading" && !hasRefreshed.current) {
      hasRefreshed.current = true;
      update();
    }
  }, [status, update]);

  const handleClick = () => {
    if (data?.user.email === "batibati@village.com") {
      route.push("/admin/village/bati-bati");
    } else {
      route.push("/admin/village/sungai-pinang");
    }
  };

  return (
    <>
      {data?.user?.role === "admin" && (
        <main
          className={`bg-gradient-to-b ${getBgColor(
            role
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
              Desa Bati-Bati
            </h1>
          </div>
          <p className="text-lg font-semibold text-gray-100 text-center mt-4 tracking-wide">
            Kecamatan Bati-Bati, Kabupaten Tanah Laut, Provinsi Kalimantan
            Selatan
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

      {data?.user?.role === "auditor" && (
        <main
          className={`bg-gradient-to-b ${getBgColor(
            role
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
              image="auditorlapor"
              hexa="text-[#1177A7]"
            />
            <Square
              countEnd={statistik[1]}
              title={title[1]}
              image="auditortelat"
              hexa="text-[#1177A7]"
            />
            <Square
              countEnd={statistik[2]}
              title={title[2]}
              image="auditorpolisi"
              hexa="text-[#1177A7]"
            />
            <Square
              countEnd={statistik[3]}
              title={title[3]}
              image="auditorberkas"
              hexa="text-[#1177A7]"
            />
          </div>
        </main>
      )}

      {data?.user?.role != "admin" && data?.user?.role != "auditor" && (
        <main
          className={`bg-gradient-to-b ${getBgColor(
            role
          )} to-white h-[75vh] pt-10 transition-all duration-700 ease-in-out`}
        >
          <div className="mx-auto w-[38%]">
            <Search />
          </div>
          <h1 className="text-4xl font-bold text-white text-center mt-8 tracking-wide">
            Rekap Dana Desa Nasional Tahun 2025
          </h1>
          <div className="flex justify-center gap-9 mt-12">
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
