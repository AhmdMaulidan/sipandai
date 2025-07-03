"use client";

import { useRouter } from "next/navigation";
import Button from "../Navbar/Button";

export default function HeaderReport() {
  const route = useRouter();
  return (
    <>
      <div className="pt-10">
        <Button
          className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-center items-center w-1/3 md:w-[9%] cursor-pointer"
          onClick={() => route.back()}
        >
          <img
            src="/assets/Village/VillageMain/arrowleft.svg"
            className="mr-2"
            alt=""
          />
          <p>Kembali</p>
        </Button>
      </div>
    </>
  );
}
