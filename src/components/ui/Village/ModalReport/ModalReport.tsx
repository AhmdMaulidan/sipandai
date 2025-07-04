"use client";

import Button from "../../Navbar/Button";
import { createContext, useState } from "react";
import { postLaporan } from "@/action/postLaporan";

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

          <div className="z-10 bg-white w-11/12 md:w-[40%] h-fit py-4 px-3 md:px-10 rounded-lg shadow-lg">
            <div className="w-full mb-3">
              <div className="flex items-center mb-4">
                <img
                  src="/assets/Village/VIllageMain/laporan.svg"
                  alt="lapor"
                  width={25}
                  height={25}
                ></img>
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

            <form
              action={handleFormSubmit}
              className="bg-gray-200 p-3 md:p-6 rounded-lg border-t-3 border-red-600 w-full"
            >
              <div className="flex flex-col">
                <label
                  className="block font-semibold text-sm md:text-lg"
                  htmlFor="title"
                >
                  Judul Dugaan
                </label>
                <input
                  name="title"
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
                <select
                  name="month"
                  className="mt-1 rounded-md w-full px-2 py-2 border border-gray-300 bg-gray-100"
                >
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
              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg">
                  Tahun Anggaran
                </label>
                <select
                  name="year"
                  className="mt-1 rounded-md w-full px-2 py-2 border border-gray-300 bg-gray-100"
                >
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg">
                  Sasaran Anggaran
                </label>
                <select
                  name="mainCategory"
                  className="mt-1 w-full rounded-md px-2 py-2 bg-gray-100 border border-gray-300"
                >
                  <option value={"pendapatandesa"}>Pendapatan Desa</option>
                  <option value={"belanjadesa"}>Belanja Desa</option>
                  <option value={"pembiayaandesa"}>Pembiayaan Desa</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg">
                  Keterangan
                </label>
                <textarea
                  name="description"
                  placeholder="Pengeluaran fiktif"
                  className="mt-1 w-full rounded-md px-3 py-1 border border-gray-300 bg-gray-100 placeholder:text-sm"
                  rows={3}
                />
              </div>
              <div className="flex justify-between pt-4">
                <Button
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded cursor-pointer"
                  onClick={() => setModal(false)}
                >
                  Batal
                </Button>
                <button
                  disabled={loading}
                  type="submit"
                  className={`bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded cursor-pointer ${
                    loading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}
