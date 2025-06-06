"use client";

import Button from "@/components/ui/Navbar/Button";
import NavList from "@/components/ui/Navbar/NavList";
import NavModal from "@/components/ui/Navbar/NavModal";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Navbar() {
  const [productModal, setProductModal] = useState(false);

  const handleModal = () => {
    setProductModal(!productModal);
  };

  return (
    <>
      <div className="flex justify-between px-10 bg-[#08B786] p-2">
        <div className="flex space-x-5">
          <Image src="/assets/Navbar/logo-white.svg" alt="logo" width={80} height={60}></Image>
          <i className="text-xl w-75 font-bold text-white pt-2">
            SISTEM PENGAWASAN ANGGARAN DANA DESA
          </i>
        </div>
        <div className="flex">
          <NavList></NavList>
          <div className="relative flex items-center">
            <div className="flex items-center space-x-5 ml-6">
              <Button className="bg-[#4D4E51C2] rounded-md py-[9px] px-4 cursor-pointer">
                <Image
                  src="/assets/Navbar/map.svg"
                  alt="user"
                  width={16}
                  height={30}
                ></Image>
              </Button>
              <Image
                src={"/assets/Navbar/profile.svg"}
                alt="user"
                width={30}
                height={30}
                className="cursor-pointer"
                onClick={handleModal}
              ></Image>
            </div>
            {productModal && (
              <NavModal>
                <Link href="/register" className="font-semibold flex">
                  <Image
                    src="/assets/Navbar/registrasi.svg"
                    alt="user"
                    width={26}
                    height={30}
                  ></Image>
                  <span className="ml-[5px]">Registrasi</span>
                </Link>
                <Link href="/login" className="font-semibold w-full flex">
                  <Image
                    src="/assets/Navbar/login.svg"
                    alt="user"
                    width={20}
                    height={30}
                  ></Image>
                  <span className="ml-[12px]">Login</span>
                </Link>
              </NavModal>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
