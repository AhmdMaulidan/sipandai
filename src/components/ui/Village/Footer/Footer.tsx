import Image from "next/image";

export default function Footer() {
  return (
    <div className="bg-[#61CDB0] text-white pt-1 pb-3 px-10 mb-6 mt-12 rounded-2xl mx-15">
      <div className="flex items-center">
        <div className="flex justify-center items-start">
          <Image
            src="/assets/Village/VillageMain/qoute.svg"
            alt="logo"
            width={60}
            height={50}
          ></Image>
          <div className="pt-2 ml-3">
            <h2 className="font-semibold text-lg">TAHUKAH KAMU ?</h2>
            <p className="text-2xl font-semibold w-[80%]">
              Kamu bisa bertanya apa saja terkait alokasi anggaran dan realisasi
              apa aja yang udah di lakukan melalui website kita
            </p>
          </div>
        </div>
        <Image
          src="/assets/Village/VIllageMain/kotak.svg"
          alt="logo"
          width={170}
          height={50}
        ></Image>
      </div>
    </div>
  );
}
