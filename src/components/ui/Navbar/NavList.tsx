import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function NavList() {
  const { data, status } = useSession();

  return (  
    <ul className="flex justify-center items-center gap-10 text-white font-semibold text-md">
      <li>
        <Link href="/">Beranda</Link>
        <div className="w-full h-0.5 bg-white"></div>
      </li>
      <li>
        <Link
          href="#"
          className="border-b-2 border-transparent hover:border-white transition duration-300"
        >
          Berita
        </Link>
      </li>
      {data?.user?.email && (
        <>
          <li className="flex items-center space-x-1">
            <Link
              href="#"
              className="border-b-2 border-transparent hover:border-white transition duration-300"
              onClick={() => signOut()}
            >
              LogOut
            </Link>
          </li>

          <li className="flex items-center space-x-1">
            <Link
              href="#"
              className="border-b-2 border-transparent hover:border-white transition duration-300"
            >
              {data?.user?.email}
            </Link>
          </li>
        </>
      )}
    </ul>
  );
}
