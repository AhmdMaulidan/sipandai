"use client";

import Button from "../../Navbar/Button";
import { createContext, useState } from "react";
import { postLaporan } from "@/action/postLaporan";
import Image from "next/image";
import Swal from "sweetalert2";

export const ModalAspirasiContext = createContext<any>(null);

export default function ModalAspirasiProvider({
  children,
  slug,
  userId,
  onSuccess,
}: {
  children: React.ReactNode;
  slug: string;
  userId: string;
  onSuccess?: () => void;
}) {
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const addAsppiration = async (formData: { location: string; title: string; description: string }) => {
    Swal.fire({
      title: 'Apakah Anda Yakin?',
      text: "Pastikan data yang Anda masukkan sudah benar sebelum mengirim aspirasi.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, Kirim!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        setLoading(true);
        setError(null);
        try {
          const response = await fetch("/api/villages/aspiration", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              slug: slug,
              location: formData.location,
              title: formData.title,
              recomendation: formData.description,
              userId: userId,
            }),
          });

          if (!response.ok) {
            throw new Error("Failed to submit aspiration");
          }
          Swal.fire({
            icon: 'success',
            title: 'Aspirasi Berhasil Dikirim',
            text: 'Terima kasih telah menyampaikan aspirasi Anda. Kami akan segera meninjau dan menindaklanjuti.',
          });
          setModal(false);
          if (onSuccess) onSuccess();
        } catch (err) {
          Swal.fire({
            icon: 'error',
            title: 'Gagal Mengirim Aspirasi',
            text: err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim aspirasi. Silakan coba lagi.',
          });
        } finally {
          setLoading(false);
        }
      }
    })
  };

  return (
    <ModalAspirasiContext.Provider value={{ modal, setModal, addAsppiration }}>
      {children}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="z-10 bg-white w-4/12 h-fit py-8 px-10 rounded-2xl shadow-lg">
            <div className="flex items-center mb-4">
              <Image
                src="/assets/Village/VIllageMain/plusCircle.svg"
                alt="lapor"
                width={32}
                height={32}
              ></Image>
              <h2 className="text-2xl font-semibold ml-2">
                Buat Aspirasi Baru
              </h2>
            </div>
            <p className="text-gray-500 mb-4">
              Sampaikan aspirasi anda untuk Kemajuan Desa
            </p>

            <form
              className="rounded-lg w-full"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const location = (form.location as HTMLInputElement).value;
                const title = (form.title as unknown as HTMLInputElement).value;
                const description = (form.description as HTMLTextAreaElement).value;
                await addAsppiration({ location, title, description });
              }}
            >
              <div className="flex flex-col">
                <label
                  className="block font-semibold text-sm md:text-lg text-gray-600"
                  htmlFor="location"
                >
                  Lokasi Terkait
                </label>
                <input
                  name="location"
                  id="location"
                  type="text"
                  placeholder="Contoh RT 01/Dusun Utara"
                  className="w-full rounded-md px-3 py-2 bg-gray-50 border border-gray-300 placeholder:text-sm"
                />
              </div>

              <div className="flex flex-col ">
                <label className="block font-semibold text-sm md:text-lg text-gray-600">
                  Judul Aspirasi
                </label>
                <input
                  name="title"
                  id="title"
                  type="text"
                  placeholder="Apa Judul Aspirasi Anda ?"
                  className="w-full rounded-md px-3 py-2 bg-gray-50 border border-gray-300 placeholder:text-sm"
                />
              </div>

              <div className="flex flex-col">
                <label className="block font-semibold text-sm md:text-lg text-gray-600">
                  Keterangan
                </label>
                <textarea
                  name="description"
                  placeholder="Ceritakan detail aspirasi yang ingin disampaikan secara rinci"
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
                  className={`bg-[#08B786] hover:bg-[#069c72] flex items-center gap-2 font-semibold text-white px-6 py-2 rounded-lg cursor-pointer ${loading ? "opacity-50 cursor-not-allowed" : ""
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
                  Kirim Aspirasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ModalAspirasiContext.Provider>
  );
}
