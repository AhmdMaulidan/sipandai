"use client";

import Image from "next/image";
import Button from "../../Navbar/Button";
import { createContext, useState } from "react";

export const ModalInputContext = createContext<any>(null);

export default function ModalInputProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [modal, setModal] = useState(false);

  return (
    <ModalInputContext.Provider value={{ modal, setModal }}>
      {children}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="z-10 bg-white w-[45%] py-4 rounded-md shadow-lg">
            <div className="w-full mb-3">
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-gray-400 ml-4">
                  Lapor
                </h2>
              </div>
            </div>

            <form className="bg-gray-200 px-6 py-7 border-t-3 border-gray-400 w-full">
              <div>
                <label className="block font-semibold" htmlFor="title">
                  Judul
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="Masukkan judul laporan"
                  className="w-[45%] rounded-md px-3 py-2 bg-gray-100 border border-gray-300"
                />
              </div>

              <div>
                <label className="block font-semibold">Tahun</label>
                <select className="mt-1 rounded-md w-[45%] px-2 py-2 border border-gray-300 bg-gray-100">
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold">Bulan</label>
                <select className="mt-1 w-[45%] rounded-md px-2 py-2 bg-gray-100 border border-gray-300">
                  <option value="1">Januari</option>
                  <option value="2">Februari</option>
                  <option value="3">Maret</option>
                  <option value="4">April</option>
                  <option value="5">Mei</option>
                  <option value="6">Juni</option>
                  <option value="7">Juli</option>
                  <option value="8">Agustus</option>
                  <option value="9">September</option>
                  <option value="10">Oktober</option>
                  <option value="11">November</option>
                  <option value="12">Desember</option>
                </select>
              </div>
            </form>

            <div className="flex justify-between px-4 pt-4">
              <Button
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded cursor-pointer"
                onClick={() => setModal(false)}
              >
                Batal
              </Button>
              <button
                type="submit"
                className="bg-blue-500 hover:bg-green-700 text-white px-6 py-2 rounded cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalInputContext.Provider>
  );
}
