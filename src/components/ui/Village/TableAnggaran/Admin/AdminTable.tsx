// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { updateIsActive } from "@/action/updateIsActive";
// import { deleteBudgetPeriod } from "@/action/deleteBudgetPeriod";
// import Loading from "@/app/loading";
// import { Village } from "@prisma/client";

// export default function AdminTable({
//   village,
//   year,
// }: {
//   village: Village;
//   year: number;
// }) {
//   const [budgetPeriod, setBudgetPeriod] = useState<{ data: any[] }>({
//     data: [],
//   });
//   const [isLoading, setIsLoading] = useState(true);
//   const [isActive, setIsActive] = useState<boolean[]>([]);
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const fetchbudgetPeriod = async () => {
//       try {
//         setIsLoading(true);
//         const response = await fetch(
//           `/api/villages/budgetPeriod?slug=${village.slug}&year=${year}`
//         );
//         const data = await response.json();
//         setBudgetPeriod(data);
//         setIsActive(data.data.map((item: any) => item.isActive));
//       } catch (error) {
//         console.error("Error fetching budgetPeriod:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchbudgetPeriod();
//   }, [village.slug, year, refreshKey]);

//   if (isLoading) {
//     return <div className="text-center">Loading...</div>;
//   }
//   const formattedData = budgetPeriod.data.map((item: any) => ({
//     ...item,
//     tanggal: new Date(item.updatedAt).toLocaleDateString("id-ID", {
//       day: "numeric",
//       year: "numeric",
//       month: "long",
//     }),
//   }));

//   if (isLoading || budgetPeriod.data.length === 0) {
//     return <Loading />;
//   }
//   return (
//     <div className="overflow-hidden rounded-lg border border-gray-300 w-[100%] mx-auto my-4">
//       <table className="w-full text-sm">
//         <thead className="text-center">
//           <tr>
//             <th className="py-2 px-3 border border-gray-300">NO</th>
//             <th className="py-2 px-3 border border-gray-300">AKSI</th>
//             <th className="py-2 px-3 border border-gray-300 text-left">
//               JUDUL
//             </th>
//             <th className="py-2 px-3 border border-gray-300 text-left">
//               SEMESTER
//             </th>
//             <th className="py-2 px-3 border border-gray-300 text-left">
//               TAHUN
//             </th>
//             <th className="py-2 px-3 border border-gray-300">TANGGAL SUBMIT</th>
//             <th className="py-2 px-3 border border-gray-300">FINALISASI</th>
//           </tr>
//         </thead>
//         <tbody className="text-center font-semibold">
//           {budgetPeriod.data.map((item: any, index: number) => (
//             <tr key={item.id}>
//               <td className="py-1 px-3 border border-gray-200">{index + 1}</td>
//               <td className="py-1 px-3 border border-gray-200">
//                 <div className="flex justify-center gap-2">
//                   <button
//                     className="p-1 rounded hover:bg-gray-100 transition-colors"
//                     onClick={() => {
//                       // handleSee(item.id)
//                     }}
//                   >
//                     <Image
//                       src="/assets/report/eye.svg"
//                       alt="View"
//                       width={30}
//                       height={30}
//                       className="cursor-pointer"
//                     />
//                   </button>
//                   <button
//                     className="p-1 rounded hover:bg-gray-100 transition-colors"
//                     onClick={async () => {
//                       setIsLoading(true);
//                       await deleteBudgetPeriod(item.id, item.villageSlug);
//                       setRefreshKey((prev) => prev + 1);
//                     }}
//                   >
//                     <Image
//                       src="/assets/report/hapus.svg"
//                       alt="Delete"
//                       width={30}
//                       height={30}
//                       className="cursor-pointer"
//                     />
//                   </button>
//                 </div>
//               </td>
//               <td className="py-1 px-3 border border-gray-200 text-left">
//                 {item.periodName}
//               </td>
//               <td className="py-1 px-3 border border-gray-200 text-left">
//                 {item.semester}
//               </td>
//               <td className="py-1 px-3 border border-gray-200 text-left">
//                 {item.year}
//               </td>
//               <td className="py-1 px-3 border border-gray-200">
//                 {formattedData[index].tanggal}
//               </td>
//               <td className="py-1 px-3 border border-gray-200">
//                 {isActive[index] ? (
//                   <div>
//                     <Image
//                       src={"/assets/Village/VillageMain/admincheck.svg"}
//                       alt="check"
//                       width={40}
//                       height={40}
//                       className="mx-auto cursor-pointer"
//                     ></Image>
//                   </div>
//                 ) : (
//                   <div
//                     onClick={() => {
//                       updateIsActive(item);
//                       isActive[index] = true;
//                     }}
//                   >
//                     <Image
//                       src={"/assets/Village/VillageMain/admincross.svg"}
//                       alt="cross"
//                       width={40}
//                       height={40}
//                       className="mx-auto cursor-pointer"
//                     ></Image>
//                   </div>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
