import Image from "next/image";

export default function VillageName() {
  return (
    <div className="flex">
      <div>
        <Image
          src="/assets/Village/maps.svg"
          alt="logo"
          width={30}
          height={0}
          className="mt-2"
        ></Image>
      </div>
      <div className="ml-4">
        <h1 className="font-semibold text-[#16604B] text-3xl">
          Desa Bati-Bati
        </h1>
        <p className=" text-gray-900 w-full">
          Kecamatan Bati-Bati, Kabupaten Tanah Laut, Provinsi Kalimantan
          Selatan.
        </p>
      </div>
    </div>
  );
}
