"use client";

import NavList from "@/components/ui/Navbar/NavList";
import NavModal from "@/components/ui/Navbar/NavModal";
import { getBgColor } from "@/utils/colors";
import { SessionProvider, signOut } from "next-auth/react";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Navbar({ role = "user" }: { role: string | null }) {
  const [productModal, setProductModal] = useState(false);
  const handleModal = () => {
    setProductModal(!productModal);
  };

  return (
    <SessionProvider>
      <div
        className={`flex justify-between px-2 md:px-10 ${getBgColor(
          role!,
        )} p-2`}
      >
        <div className="flex space-x-5">
          <Image
            src="/assets/Navbar/logo.svg"
            alt="logo"
            width={80}
            height={60}
          />
          <i className="text-xl w-75 font-bold text-white pt-2 hidden md:block">
            SISTEM PENGAWASAN ANGGARAN DANA DESA
          </i>
        </div>
        <div className="flex">
          <NavList />
          <div className="relative flex items-center">
            <div className="ml-2 sm:ml-3 md:ml-6">
              <Image
                src={"/assets/Navbar/profile.svg"}
                alt="user"
                width={33}
                height={30}
                className="cursor-pointer hidden md:block"
                onClick={handleModal}
              />

              <Image
                src={"/assets/Navbar/hamburger.svg"}
                alt="user"
                width={30}
                height={30}
                className="cursor-pointer md:hidden"
                onClick={handleModal}
              />
            </div>
            {productModal && (
              <NavModal>
                <>
                  {role ? (
                    <>
                      <div
                        className="font-semibold flex cursor-pointer"
                        onClick={() => signOut()}
                      >
                        <Image
                          src="/assets/Navbar/login.svg"
                          alt="user"
                          width={26}
                          height={30}
                        />
                        <span className="ml-[5px]">Logout</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <Link href="/register" className="font-semibold flex">
                        <Image
                          src="/assets/Navbar/registrasi.svg"
                          alt="user"
                          width={26}
                          height={30}
                        />
                        <span className="ml-[5px]">Registrasi</span>
                      </Link>
                      <Link href="/login" className="font-semibold w-full flex">
                        <Image
                          src="/assets/Navbar/login.svg"
                          alt="user"
                          width={20}
                          height={30}
                        />
                        <span className="ml-[12px]">Login</span>
                      </Link>
                    </>
                  )}
                </>
              </NavModal>
            )}
          </div>
        </div>
      </div>
    </SessionProvider>
  );
}

export default Navbar;
