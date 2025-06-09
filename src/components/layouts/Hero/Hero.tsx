"use client";

import Search from "@/components/ui/Hero/Search";
import Square from "@/components/ui/Hero/Square";
import { useSession } from "next-auth/react";

export default function Hero() {
  const { data, status } = useSession();

  return (
    <main
      className={`bg-gradient-to-b ${data?.user?.email === "admin@village.gov.id" ? `from-[#E27303]` : `from-[#08B786]`} to-white h-[75vh] pt-10`}
    >
      <div className="mx-auto w-[38%]">
        <Search></Search>
      </div>

      <h1 className="text-4xl font-bold text-white text-center mt-8 tracking-wide">
        Rekap Dana Desa Nasional Tahun 2025
      </h1>
      <div className="flex justify-center gap-9 mt-12">
        <Square countEnd={83971} title="Jumlah Desa" image="home"></Square>
        <Square
          countEnd={71}
          title="Total Dana Desa 2025"
          image="chart"
        ></Square>
        <Square
          countEnd={131}
          title="Total Pendapatan Desa 2025"
          image="money"
        ></Square>
        <Square
          countEnd={246}
          title="Total Belanja Desa 2025"
          image="bag"
        ></Square>
      </div>
    </main>
  );
}
