// "use client";

// import Dropdown from "./Dropdown";
// import { useContext, useState } from "react";
// import Button from "../../Navbar/Button";
// import { ModalInputContext } from "../ModalReport/ModalInput";
// import { useRouter } from "next/navigation";
// import AdminInputTable from "../TableAnggaran/Admin/AdminInputTable";
// import AdminTable from "../TableAnggaran/Admin/AdminTable";

// export default function AdminOverview({ slug }: { slug: string }) {
//   const { setModal } = useContext(ModalInputContext);

//   const [table, setTable] = useState({ table: false, id: "" });
//   const route = useRouter();
//   const currentDate = new Date();
//   const [selectedYear, setSelectedYear] = useState(
//     currentDate.getFullYear().toString(),
//   );
//   const handleSee = (id: string) => {
//     setTable({ table: true, id: id });
//   };

//   return (
//     <div>
//       <h1 className="font-bold text-lg text-[#E27303] mb-4">Laporan APDes</h1>
//       <div className="w-full h-[3px] bg-[#E27303]"></div>

//       {table.table ? (
//         <AdminInputTable setTable={setTable} table={table.id} />
//       ) : (
//         <>
//           <div className=" my-5 flex gap-3">
//             <Button
//               className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-around items-center w-1/8 cursor-pointer"
//               onClick={() => route.back()}
//             >
//               <img src="/assets/Village/VillageMain/arrowleft.svg" alt="" />
//               <p>Keluar</p>
//             </Button>
//             <Button
//               className="rounded-md bg-[#5DAB2C] text-white py-2 px-4 font-semibold flex justify-around items-center w-2/8 cursor-pointer"
//               onClick={() => setModal(true)}
//             >
//               <img
//                 src="/assets/Village/VillageMain/adminplus.svg"
//                 className="border-r-2 border-white pr-6"
//                 alt=""
//               />
//               <p>Tambah Laporan</p>
//             </Button>
//           </div>
//           <div>
//             <Dropdown
//               dateValue={selectedYear}
//               onChange={(e) => setSelectedYear(e.target.value)}
//             >
//               <option value="2023">2023</option>
//               <option value="2024">2024</option>
//               <option value="2025">2025</option>
//             </Dropdown>
//           </div>
//           <AdminTable
//             handleSee={handleSee}
//             year={Number(selectedYear)}
//             slug={slug}
//           ></AdminTable>
//         </>
//       )}
//     </div>
//   );
// }
