// "use client";

// import { postBudgetPeriod } from "@/action/postBudgetPeriod";
// import { createContext, useActionState, useEffect, useState } from "react";
// import { FormButtons } from "@/components/ui/component/FormButton";

// export const ModalInputContext = createContext<any>(null);

// export default function ModalInputProvider({
//   villageSlug,
//   children,
// }: {
//   villageSlug: string;
//   children: React.ReactNode;
// }) {
//   const [modal, setModal] = useState(false);
//   const [modalAspirasi, setModalAspirasi] = useState(false);
//   const [state, formActions] = useActionState(
//     async (_prevState: any, formData: FormData) => {
//       const periodName = formData.get("periodName") as string;
//       const year = Number(formData.get("year"));
//       const semester = Number(formData.get("semester"));
//       const slug = villageSlug ?? "";
//       if (!periodName || !year || !semester || !slug) {
//         return { success: false, message: "Semua data harus diisi." };
//       }
//       return await postBudgetPeriod({
//         periodName,
//         year,
//         semester,
//         villageSlug: slug,
//       }).then((result) => {
//         if (result.success) {
//           setModal(false);
//           window.location.reload();
//         }
//         return result;
//       });
//     },
//     null,
//   );

//   return (
//     <ModalInputContext.Provider
//       value={{ modal, setModal, modalAspirasi, setModalAspirasi }}
//     >
//       {children}

//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div className="absolute inset-0 bg-black opacity-50"></div>

//           <div className="z-10 bg-white w-[45%] py-4 rounded-md shadow-lg">
//             <div className="w-full mb-3">
//               <div className="mb-4">
//                 <h2 className="text-xl font-semibold text-gray-400 ml-4">
//                   Tambah Laporan
//                 </h2>
//               </div>
//             </div>

//             <form
//               className="bg-gray-200 px-6 py-7 border-t-3 border-gray-400 w-full"
//               action={formActions}
//             >
//               {state?.message && !state.success && (
//                 <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
//                   {state.message}
//                 </div>
//               )}

//               <div className="mb-4">
//                 <label className="block font-semibold" htmlFor="title">
//                   Judul
//                 </label>
//                 <input
//                   id="title"
//                   type="text"
//                   name="periodName"
//                   placeholder="Masukkan judul laporan"
//                   className={`w-[45%] rounded-md px-3 py-2 bg-gray-100 border ${
//                     state?.success === false
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                 />
//               </div>

//               <div className="mb-4">
//                 <label className="block font-semibold">Tahun</label>
//                 <select
//                   className={`mt-1 rounded-md w-[45%] px-2 py-2 border ${
//                     state?.success === false
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   } bg-gray-100`}
//                   name="year"
//                 >
//                   <option value="">Pilih Tahun</option>
//                   <option value="2025">2025</option>
//                   <option value="2024">2024</option>
//                   <option value="2023">2023</option>
//                 </select>
//               </div>

//               <div className="mb-4">
//                 <label className="block font-semibold">Bulan</label>
//                 <select
//                   className={`mt-1 w-[45%] rounded-md px-2 py-2 bg-gray-100 border ${
//                     state?.success === false
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   name="semester"
//                 >
//                   <option value="">Pilih Bulan</option>
//                   <option value="1">Januari</option>
//                   <option value="2">Februari</option>
//                   <option value="3">Maret</option>
//                   <option value="4">April</option>
//                   <option value="5">Mei</option>
//                   <option value="6">Juni</option>
//                   <option value="7">Juli</option>
//                   <option value="8">Agustus</option>
//                   <option value="9">September</option>
//                   <option value="10">Oktober</option>
//                   <option value="11">November</option>
//                   <option value="12">Desember</option>
//                 </select>
//               </div>

//               <FormButtons onCancel={() => setModal(false)} />
//             </form>
//           </div>
//         </div>
//       )}
//     </ModalInputContext.Provider>
//   );
// }
