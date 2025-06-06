import Image from "next/image";

export default function Netizen({
  user,
  komentar,
  tanggal,
}: {
  user: string;
  komentar: string;
  tanggal: string;
}) {
  return (
    <div className="mt-7 flex items-start">
      <Image
        src="/assets/Village/VillageMain/profile.svg"
        alt="profile"
        width={50}
        height={50}
        className="mr-5"
      ></Image>
      <div>
        <div className="flex items-center">
          <h1 className="font-semibold text-md mr-4">{user}</h1>
          <p className="text-gray-400 text-sm">{tanggal}</p>
        </div>
        <p className="w-full text-sm">{komentar}</p>
      </div>
    </div>
  );
}
