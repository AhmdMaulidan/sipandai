"use client";

import Image from "next/image";
import Button from "../../Navbar/Button";
import { createContext, useState } from "react";

export const ModalContext = createContext<any>(null);

export default function ModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [modal, setModal] = useState(false);

  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <ModalContext.Provider value={{ modal, setModal }}>
      {children}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="z-10 bg-white w-11/12 md:w-[40%] h-fit py-4 px-3 md:px-10 rounded-lg shadow-lg">
            <div className="w-full mb-3">
              <div className="flex items-center mb-4">
                <Image
                  src="/assets/Village/VIllageMain/laporan.svg"
                  alt="lapor"
                  width={25}
                  height={25}
                ></Image>
                <h2 className="text-xl font-semibold text-red-600 ml-2">
                  Lapor
                </h2>
              </div>
              <Button
                className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-center items-center w-4/12 md:w-[19%] cursor-pointer"
                onClick={() => setModal(false)}
              >
                <img
                  src="/assets/Village/VillageMain/arrowleft.svg"
                  className="mr-2"
                  alt=""
                />
                <p>Kembali</p>
              </Button>
            </div>

            <form className="bg-gray-200 p-3 md:p-6 rounded-lg border-t-3 border-red-600 w-full">
              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg" htmlFor="title">
                  Judul Dugaan
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="Masukkan judul dugaan"
                  className="w-full rounded-md px-3 py-2 bg-gray-100 border border-gray-300"
                />
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg">
                  Tahun Anggaran
                </label>
                <select className="mt-1 rounded-md w-full px-2 py-2 border border-gray-300 bg-gray-100">
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg">
                  Sasaran Anggaran
                </label>
                <select className="mt-1 w-full rounded-md px-2 py-2 bg-gray-100 border border-gray-300">
                  <option value={"belanjadesa"}>Belanja Desa</option>
                  <option value={"pendapatandesa"}>Pendapatan Desa</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg">
                  Keterangan
                </label>
                <textarea
                  placeholder="Pengeluaran fiktif"
                  className="mt-1 w-full rounded-md px-3 py-1 border border-gray-300 bg-gray-100 placeholder:text-sm"
                  rows={3}
                />
              </div>

              <div className="flex mt-5">
                <label className="block font-semibold text-sm md:text-lg">
                  Bukti <span className="text-gray-500">(jika ada)</span>
                </label>
                <label className="flex items-center justify-center w-25 h-9 rounded cursor-pointer bg-white ml-3 border border-gray-400 px-2 text-sm text-center">
                  {fileName ? (
                    <span className="truncate">{fileName}</span>
                  ) : (
                    <span className="text-2xl">+</span>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
            </form>

            <div className="flex justify-between pt-4">
              <Button
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded cursor-pointer"
                onClick={() => setModal(false)}
              >
                Batal
              </Button>
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}
