import Image from "next/image";

export default function SummaryAi() {
  return (
    <div className="rounded-md bg-[#E2E8F0] pt-4 pl-2 pr-7 pb-5 flex justify-between items-start">
      <Image
        src="/assets/Village/VIllageMain/shuriken.svg"
        alt="logo"
        width={50}
        height={50}
      ></Image>
      <div className="my-4">
        <div className="mb-5">
          <h1 className="text-2xl font-semibold text-[#08B786]">
            Ringkasan Pendapatan Desa Bati-Bati Tahun 2025
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Necessitatibus, dolore, eveniet ipsum voluptas iure cupiditate
            omnis, tempore facere veritatis recusandae odio laborum error ipsam
            doloribus officiis quisquam. Sint molestiae enim consectetur error
            unde itaque voluptas, reiciendis quaerat dicta, praesentium totam
            amet ducimus? Magnam officiis vel architecto! Consequuntur fugit
            dolorum officiis.
          </p>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-[#08B786]">
            Rincian Sumber Pendapatan:
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum
            doloribus mollitia saepe officia iste ipsa odit id earum delectus
            veritatis, fugiat laudantium, quos autem totam placeat nulla
            temporibus sunt, atque pariatur consequatur voluptate accusantium
            dignissimos minima vel! Accusamus perspiciatis totam ipsum saepe
            rerum nam, dignissimos maxime exercitationem enim cum iure
            voluptates blanditiis sit illo, quibusdam quo consequuntur. Nobis
            deleniti voluptate, quibusdam porro praesentium fugit pariatur
            libero impedit dignissimos sequi dolorem quam quidem nisi cupiditate
            culpa laboriosam doloremque odio dolore? Odit.
          </p>
        </div>
      </div>
    </div>
  );
}
