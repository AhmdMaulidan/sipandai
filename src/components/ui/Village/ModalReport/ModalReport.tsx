"use client";

import Button from "../../Navbar/Button";
import { createContext, useState } from "react";
import { postLaporan } from "@/action/postLaporan";
import Image from "next/image";

export const ModalContext = createContext<any>(null);

export default function ModalProvider({
  children,
  slug,
  userId,
}: {
  children: React.ReactNode;
  slug: string;
  userId: string;
}) {
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (formData: FormData) => {
    setLoading(true);
    const title = formData.get("title") as string;
    const year = parseInt(formData.get("year") as string);
    const month = parseInt(formData.get("month") as string);
    const mainCategory = formData.get("mainCategory") as string;
    const description = formData.get("description") as string;
    const result = await postLaporan({
      title,
      year,
      month,
      mainCategory,
      description,
      villageSlug: slug,
      userId,
    });

    if (result.success) {
      setModal(false);
    } else if (result.message) {
      console.error(result.message);
    }

    setLoading(false);
  };

  return (
    <ModalContext.Provider value={{ modal, setModal }}>
      {children}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="z-10 bg-white w-4/12 h-fit py-8 px-10 rounded-2xl shadow-lg">
            <div className="flex items-center mb-4">
              <Image
                src="/assets/Village/VIllageMain/laporan.svg"
                alt="lapor"
                width={32}
                height={32}
              ></Image>
              <h2 className="text-2xl font-semibold ml-2">Lapor Dugaan</h2>
            </div>
            <p className="text-gray-500 mb-4">
              Laporkan dugaan penyimpangan anggaran desa
            </p>

            <form action={handleFormSubmit} className="rounded-lg w-full">
              <div className="flex flex-col">
                <label
                  className="block font-semibold text-sm md:text-lg text-gray-600"
                  htmlFor="title"
                >
                  Judul Dugaan
                </label>
                <input
                  name="title"
                  id="title"
                  type="text"
                  placeholder="Masukkan judul dugaan"
                  className="w-full rounded-md px-3 py-2 bg-gray-50 border border-gray-300"
                />
              </div>
              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg text-gray-600">
                  Semester Anggaran
                </label>
                <select
                  name="year"
                  className="mt-1 rounded-md w-full px-2 py-2 border border-gray-300 bg-gray-50"
                >
                  <option value="2025">Semester 1</option>
                  <option value="2024">Semester 2</option>
                  <option value="2023">Semua</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg text-gray-600">
                  Sasaran Anggaran
                </label>
                <select
                  name="mainCategory"
                  className="mt-1 w-full rounded-md px-2 py-2 bg-gray-50 border border-gray-300"
                >
                  <option value={"pendapatandesa"}>Pendapatan Desa</option>
                  <option value={"belanjadesa"}>Belanja Desa</option>
                  <option value={"pembiayaandesa"}>Pembiayaan Desa</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg text-gray-600">
                  Keterangan
                </label>
                <textarea
                  name="description"
                  placeholder="Pengeluaran fiktif"
                  className="mt-1 w-full rounded-md px-3 py-1 border border-gray-300 bg-gray-50 placeholder:text-sm"
                  rows={3}
                />
              </div>
              <div className="flex justify-between pt-4">
                <Button
                  className="bg-gray-50 hover:bg-gray-200 text-gray-600 px-6 py-2 border border-gray-300 rounded-lg cursor-pointer"
                  onClick={() => setModal(false)}
                >
                  Batal
                </Button>
                <button
                  disabled={loading}
                  type="submit"
                  className={`bg-red-600 hover:bg-red-700 flex items-center gap-2 font-semibold text-white px-6 py-2 rounded-lg cursor-pointer ${
                    loading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                    />
                  </svg>
                  Kirim Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}
