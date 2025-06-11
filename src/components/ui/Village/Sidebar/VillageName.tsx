import Image from "next/image";

export default function VillageName({
  villageName,
  province,
  regency,
  subDistrict,
  text_color,
  image,
}: {
  villageName: String;
  province: String;
  regency: string;
  subDistrict: String;
  text_color: String;
  image: string;
}) {
  return (
    <div className="flex">
      <div>
        <Image
          src={image}
          alt="logo"
          width={30}
          height={0}
          className="mt-2"
        ></Image>
      </div>
      <div className="ml-4">
        <h1 className={`font-semibold ${text_color} text-3xl`}>
          {villageName}
        </h1>
        <p className=" text-gray-900 w-full">
          Kecamatan {subDistrict}, Kabupaten {regency}, Provinsi {province}
          Selatan.
        </p>
      </div>
    </div>
  );
}
