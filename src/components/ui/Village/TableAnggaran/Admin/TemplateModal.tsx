"use client";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { postBudgetPeriod } from "@/action/postBudgetPeriod";

const TemplateModal = ({
  villageId,
  onClose,
  onCreated,
}: {
  villageId: string;
  onClose: () => void;
  onCreated: (year: number, semester: number) => void;
}) => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const [semester, setSemester] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const periodName = semester === 3
        ? `apdes tahunan tahun ${year}`
        : `apdes semester ${semester} tahun ${year}`;

      const result = await postBudgetPeriod({
        periodName,
        year,
        semester,
        villageId,
      });

      if (!result.success) {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: result.message || "Gagal membuat template. Periode mungkin sudah ada.",
        });
        return;
      }

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Template berhasil dibuat!",
        timer: 1500,
        showConfirmButton: false,
      });

      onCreated(year, semester);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Terjadi kesalahan saat membuat template.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#E27303] to-[#F5A623] px-6 py-4">
          <h2 className="text-white font-bold text-lg">Tambah Template Anggaran</h2>
          <p className="text-white/80 text-sm mt-0.5">
            Pilih tahun dan semester untuk template baru
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Tahun
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              min={2020}
              max={2100}
              placeholder="Masukkan tahun"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E27303] focus:border-transparent transition-all"
            />
          </div>

          {/* Semester */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Semester
            </label>
            <select
              value={semester}
              onChange={(e) => setSemester(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E27303] focus:border-transparent transition-all"
            >
              <option value={1}>Semester 1</option>
              <option value={2}>Semester 2</option>
              <option value={3}>Tahunan</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-5 py-2 rounded-lg text-sm font-semibold text-gray-600 border border-gray-300 hover:bg-gray-100 transition-all cursor-pointer disabled:opacity-50"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-[#E27303] hover:bg-[#C25A00] transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            {loading && (
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplateModal;
