import { getTextColor } from "@/utils/colors";
import { BudgetPeriod, Village } from "@prisma/client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function SummaryAi({
  role,
  budgetData,
  village,
}: {
  village: Village;
  role: string;
  budgetData: BudgetPeriod;
}) {
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [summary, setSummary] = useState<string>("");
  const [dots, setDots] = useState<string>("");

  const sendMessage = async (): Promise<void> => {
    if (!message.trim()) return;
    console.log(budgetData);
    setLoading(true);
    setSummary("");

    try {
      const res = await fetch(
        `/api/villages/AI?village=${budgetData.id}&role=${role}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: message,
          }),
        },
      );

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error: ${res.status}`);
      }

      const data = await res.json();
      setSummary(data.summary || "Tidak ada ringkasan yang dihasilkan");
    } catch (error) {
      console.error("Error:", error);
      setSummary(
        `Error: ${
          error instanceof Error ? error.message : "Failed to get response"
        }`,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!loading) {
      setDots("");
      return;
    }

    const interval = setInterval(() => {
      setDots((prev) => (prev.length === 3 ? "" : prev + "."));
    }, 500);

    return () => {
      clearInterval(interval);
    };
  }, [loading]);

  return (
    <>
      <div className="rounded-md bg-[#E2E8F0] pt-4 pl-2 pr-4 md:pr-7 pb-5 flex justify-between items-start">
        <img
          src={`/assets/Village/VIllageMain/${
            role === "auditor" ? "auditorshuriken.svg" : "shuriken.svg"
          }`}
          alt="logo"
          width={50}
          height={50}
        />
        <div className="my-4 w-full">
          <div className="mb-5">
            <h1
              className={`text-lg md:text-2xl font-semibold ${getTextColor(
                role,
              )}`}
            >
              Ringkasan Pendapatan Desa {village.villageName} Tahun{" "}
              {budgetData.year}
            </h1>
            <p className="mt-2 text-sm md:text-lg text-gray-700">
              {loading
                ? "Memuat ringkasan" + dots
                : summary || "Belum ada ringkasan yang dihasilkan"}
            </p>
          </div>
        </div>
      </div>

      <div className="relative w-full md:w-[85%] mx-auto mb-4 mt-5">
        <input
          onChange={(e) => setMessage(e.target.value)}
          value={message}
          type="text"
          placeholder="Cari tau apapun dengan bantuan AI"
          className="py-3 px-3 rounded-2xl border border-gray-300 focus:outline-none w-full placeholder:text-[13px]"
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className={`absolute top-2 right-3 ${
            loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          <Image
            src={`/assets/Village/VillageMain/${
              role === "auditor" ? "auditorsubmit" : "submit"
            }.svg`}
            alt="submit"
            width={33}
            height={20}
          />
        </button>
      </div>
    </>
  );
}
