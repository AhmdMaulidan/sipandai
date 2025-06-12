"use client";

import { useRouter } from "next/navigation";
import Button from "../Navbar/Button";

export default function HeaderReport({ id }: { id?: string[] }) {
  const route = useRouter();
  return (
    <div>
      <Button
        className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-center items-center w-[9%] cursor-pointer"
        onClick={() => route.back()}
      >
        <img
          src="/assets/Village/VillageMain/arrowleft.svg"
          className="mr-2"
          alt=""
        />
        <p>Kembali</p>
      </Button>
      <h1 className="font-semibold text-2xl my-5">
        {id ? "Laporan Anda" : "Laporan Pengguna"}
      </h1>
    </div>
  );
}
