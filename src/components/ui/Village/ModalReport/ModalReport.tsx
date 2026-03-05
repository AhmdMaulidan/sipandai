"use client";

import Button from "../../Navbar/Button";
import { createContext, useState, useRef } from "react";
import { postLaporan } from "@/action/postLaporan";
import Image from "next/image";
import Swal from "sweetalert2";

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
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...newFiles]);
    }
    // Reset input so the same file can be selected again
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFormSubmit = async (formData: FormData) => {
    setLoading(true);
    const title = formData.get("title") as string;
    const year = parseInt(formData.get("year") as string);
    const month = parseInt(formData.get("month") as string);
    const mainCategory = formData.get("mainCategory") as string;
    const description = formData.get("description") as string;

    let uploadedFiles: { fileName: string; fileSize: number; fileType: string; fileUrl: string }[] = [];

    // Upload files if any
    if (selectedFiles.length > 0) {
      const uploadData = new FormData();
      selectedFiles.forEach((file) => uploadData.append("files", file));

      try {
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });
        const uploadResult = await uploadRes.json();
        if (uploadResult.success) {
          uploadedFiles = uploadResult.files;
        } else {
          Swal.fire({
            icon: "error",
            title: "Gagal Mengunggah File",
            text: uploadResult.error,
          });
          setLoading(false);
          return;
        }
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Terjadi Kesalahan",
          text: "Gagal mengunggah file pendukung.",
        });
        setLoading(false);
        return;
      }
    }

    const result = await postLaporan({
      title,
      year,
      month,
      mainCategory,
      description,
      villageSlug: slug,
      userId,
      files: uploadedFiles.length > 0 ? uploadedFiles : undefined,
    });

    if (result.success) {
      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Laporan berhasil dikirim!",
        timer: 1500,
        showConfirmButton: false,
      });
      setModal(false);
      setSelectedFiles([]);
    } else {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: result.message || "Gagal mengirim laporan.",
      });
    }

    setLoading(false);
  };

  return (
    <ModalContext.Provider value={{ modal, setModal }}>
      {children}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="z-10 bg-white w-full max-w-lg h-fit max-h-[90vh] overflow-y-auto py-8 px-10 rounded-2xl shadow-lg mx-4">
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

              {/* File Upload Section */}
              <div className="flex flex-col mt-2">
                <label className="block font-semibold text-sm md:text-lg text-gray-600 mb-1">
                  File Pendukung
                </label>
                <div
                  className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-red-400 hover:bg-red-50/30 transition-all"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-8 h-8 mx-auto text-gray-400 mb-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
                    />
                  </svg>
                  <p className="text-sm text-gray-500">
                    Klik untuk memilih file
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Gambar, PDF, atau dokumen lainnya
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {/* Selected Files List */}
                {selectedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {selectedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3 py-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5 text-gray-500 flex-shrink-0"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                            />
                          </svg>
                          <div className="min-w-0">
                            <p className="text-sm text-gray-700 truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full p-1 transition-colors flex-shrink-0 cursor-pointer"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-4 h-4"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M6 18 18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  className="bg-gray-50 hover:bg-gray-200 text-gray-600 px-6 py-2 border border-gray-300 rounded-lg cursor-pointer"
                  onClick={() => { setModal(false); setSelectedFiles([]); }}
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
                  {loading ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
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
                  )}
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
