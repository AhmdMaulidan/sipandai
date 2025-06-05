import Image from "next/image";
import Link from "next/link";

export default function NavList() {
  return (
    <ul className="flex justify-center items-center gap-10 text-white font-semibold text-md">
      <li>
        <Link href="/">Beranda</Link>
        <div className="w-full h-0.5 bg-white"></div>
      </li>
      <li>
        <Link
          href="/"
          className="border-b-2 border-transparent hover:border-white transition duration-300"
        >
          Berita
        </Link>
      </li>
      <li className="flex items-center space-x-1">
        <Link
          href="/"
          className="border-b-2 border-transparent hover:border-white transition duration-300"
        >
          Produk
        </Link>
        <Image
          src="/assets/Navbar/downarrow.svg"
          alt="logo"
          width={10}
          height={10}
        ></Image>
      </li>
      <li className="flex items-center space-x-1">
        <Link
          href="/"
          className="border-b-2 border-transparent hover:border-white transition duration-300"
        >
          Informasi Publik
        </Link>
        <Image
          src="/assets/Navbar/downarrow.svg"
          alt="logo"
          width={10}
          height={10}
        ></Image>
      </li>
    </ul>
  );
}
