import Image from "next/image";

export default function SideNav({
  title,
  logo,
  arrow,
  onClick,
}: {
  title: string;
  logo: string;
  arrow?: string | null;
  onClick?: () => void | null;
}) {
  return (
    <div
      className="flex items-center justify-between bg-white py-3 pl-3 pr-6 rounded-lg mb-2 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-center">
        <Image
          src={`/assets/Village/${logo}.svg`}
          alt="logo"
          width={30}
          height={30}
        ></Image>
        <h1 className="font-semibold ml-2">{title}</h1>
      </div>
      {arrow && (
        <Image
          src={arrow}
          alt="logo"
          width={10}
          height={10}
          className="hidden md:block"
        ></Image>
      )}
    </div>
  );
}
