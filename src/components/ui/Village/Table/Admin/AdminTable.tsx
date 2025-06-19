"use client";

import { prisma } from "@/lib/db";
import Image from "next/image";
import {
  JSXElementConstructor,
  Key,
  ReactElement,
  ReactNode,
  ReactPortal,
  use,
  useEffect,
  useState,
} from "react";
import { updateIsActive } from "@/action/updateIsActive";

export default function AdminTable({
  handleSee,
  year,
  slug,
}: {
  handleSee: (id: string) => void;
  year: number;
  slug: string;
}) {
  const [budgetPeriod, setBudgetPeriod] = useState<{ data: any[] }>({
    data: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isActive, setIsActive] = useState<boolean[]>([]);

  useEffect(() => {
    const fetchbudgetPeriod = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `/api/villages/budgetPeriod?slug=${slug}&year=${year}`
        );
        const data = await response.json();
        setBudgetPeriod(data);
        console.log("Budget Period Data:", data);
        setIsActive(data.data.map((item: any) => item.isActive));

      } catch (error) {
        console.error("Error fetching budgetPeriod:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchbudgetPeriod();
  }, [slug, year]);
  if (isLoading) {
    return <div className="text-center">Loading...</div>;
  }
  console.log(isActive)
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
          {budgetPeriod.data.map((item: any, index: number) => (
            <tr key={item.id}>
              <td className="py-1 px-3 border border-gray-200">{index + 1}</td>
              <td className="py-2 border border-gray-200 flex">
                <Image
                  src="/assets/report/eye.svg"
                  alt="logo"
                  width={40}
                  height={40}
                  className="cursor-pointer mx-auto"
                  onClick={() => handleSee(item.id)}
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
                {isActive[index] ? (
                  <div>
                    <Image
                      src={"/assets/Village/VillageMain/admincheck.svg"}
                      alt="check"
                      width={40}
                      height={40}
                      className="mx-auto cursor-pointer"
                    ></Image>
                  </div>
                ) : (
                  <div
                    onClick={() => {
                      console.log("Finalisasi");
                      updateIsActive(item);
                      isActive[index] = true;
                    }}
                  >
                    <Image
                      src={"/assets/Village/VillageMain/admincross.svg"}
                      alt="cross"
                      width={40}
                      height={40}
                      className="mx-auto cursor-pointer"
                    ></Image>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
