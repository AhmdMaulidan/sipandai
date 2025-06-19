"use client";

import Image from "next/image";
import { JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from "react";

export default function AdminTable({ setTable, budgetPeriod }: { setTable: any, budgetPeriod: any }) {
  const handleSee = () => {
    setTable(true);
  };
  return (
    <div className="overflow-hidden rounded-lg border border-gray-300 w-[100%] mx-auto my-4">
      <table className="w-full text-sm">
        <thead className="text-center">
          <tr>
            <th className="py-2 px-3 border border-gray-300">NO</th>
            <th className="py-2 px-3 border border-gray-300">AKSI</th>
            <th className="py-2 px-3 border border-gray-300 text-left">
              JUDUL
            </th>
            <th className="py-2 px-3 border border-gray-300 text-left">
              BULAN
            </th>
            <th className="py-2 px-3 border border-gray-300">TANGGAL SUBMIT</th>
            <th className="py-2 px-3 border border-gray-300">FINALISASI</th>
          </tr>
        </thead>
        <tbody className="text-center font-semibold">
          {budgetPeriod.data.map((item: { id: Key | null | undefined; periodName: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; year: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; updatedAt: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; isActive: any; }, index: number) => (
            <tr key={item.id}>
              <td className="py-1 px-3 border border-gray-200">{index + 1}</td>
              <td className="py-2 border border-gray-200 flex">
                <Image
                  src="/assets/report/eye.svg"
                  alt="logo"
                  width={40}
                  height={40}
                  className="cursor-pointer mx-auto"
                  onClick={() => handleSee()}
                />
                {/* <Image
                  src="/assets/report/hapus.svg"
                  alt="logo"
                  width={40}
                  height={40}
                  className="cursor-pointer mx-auto"
                  onClick={() => handleDelete(item.id)}
                /> */}
              </td>
              <td className="py-1 px-3 border border-gray-200 text-left">
                {item.periodName}
              </td>
              <td className="py-1 px-3 border border-gray-200 text-left">
                {item.year}
              </td>
              <td className="py-1 px-3 border border-gray-200">
                {item.updatedAt}
              </td>
              <td className="py-1 px-3 border border-gray-200">
                {item.isActive ? (
                  <Image
                    src={"/assets/Village/VillageMain/admincheck.svg"}
                    alt="check"
                    width={40}
                    height={40}
                    className="mx-auto cursor-pointer"
                  ></Image>
                ) : (
                  <Image
                    src={"/assets/Village/VillageMain/admincross.svg"}
                    alt="cross"
                    width={40}
                    height={40}
                    className="mx-auto cursor-pointer"
                  ></Image>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
