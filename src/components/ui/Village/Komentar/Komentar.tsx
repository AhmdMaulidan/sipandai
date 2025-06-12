import Image from "next/image";
import Button from "../../Navbar/Button";
import Netizen from "./Netizen";
import { komentarNetizen } from "@/services/village";

export default function Komentar({ role }: { role: string }) {
  return (
    <div>
      <h1 className="font-bold text-2xl">3 Komentar</h1>
      <div className="mt-7 flex">
        <Image
          src="/assets/Village/VillageMain/profile.svg"
          alt="profile"
          width={50}
          height={50}
          className="mr-5"
        ></Image>
        <input
          type="text"
          placeholder="Tambah Komentar..."
          className="border-b-1 border-gray-400 w-full outline-none placeholder:text-xl"
        />
      </div>
      <div className="text-right mt-5">
        <Button className="font-semibold text-lg cursor-pointer">Batal</Button>
        <Button
          className={`ml-5 text-white ${
            role === "auditor" ? "bg-[#0093DD]" : "bg-[#08B786]"
          } font-semibold text-md rounded-2xl px-4 py-2 cursor-pointer`}
        >
          Komentar
        </Button>
      </div>
      {komentarNetizen.map((data, index) => (
        <Netizen
          key={index}
          user={data.user}
          komentar={data.komentar}
          tanggal={data.tanggal}
        ></Netizen>
      ))}
    </div>
  );
}
