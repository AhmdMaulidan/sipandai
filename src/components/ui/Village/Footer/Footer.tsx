import { auth } from "@/auth";
import { getBgColor } from "@/utils/colors";
import Image from "next/image";

export default async function Footer() {
  const session = await auth();
  return (
    <div
      className={` ${getBgColor(
        session?.user?.role || "user",
      )} text-white pt-0.5 pb-2 px-10 mb-4 mt-12 rounded-2xl hidden md:block`}
    >
      <div className="flex items-center">
        <div className="flex justify-center items-start">
          <Image
            src="/assets/Village/petik.svg"
            alt="qoute"
            width={60}
            height={50}
          ></Image>
          <div className="pt-2 ml-3">
            <h2 className="font-semibold text-lg">TAHUKAH KAMU ?</h2>
            <p className="text-2xl font-semibold w-[80%]">
              Kamu bisa melihat alokasi anggaran dan realisasi apa aja yang udah
              di lakukan melalui website kita
            </p>
          </div>
        </div>
        <img
          src="/assets/Village/VIllageMain/kotak.svg"
          alt="logo"
          width={170}
          height={50}
        ></img>
      </div>
    </div>
  );
}
