import { BudgetPeriod } from "@prisma/client";
import Image from "next/image";
import { useState } from "react";

export default function SummaryAi({
  role,
  budgetData,
}: {
  role: string;
  budgetData: BudgetPeriod;
}) {
  const truth = true;
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [summary, setSummary] = useState<string>("");

  const sendMessage = async (): Promise<void> => {
    if (!message.trim()) return;
    console.log(budgetData);
    setLoading(true);
    setSummary("");

    try {
      const res = await fetch("/api/villages/AI", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message,
        }),
      });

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
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {truth ? (
        <div className="rounded-md bg-[#E2E8F0] pt-4 pl-2 pr-7 pb-5 flex justify-between items-start">
          <Image
            src={`/assets/Village/VIllageMain/${
              role === "auditor" ? "auditorshuriken" : "shuriken"
            }.svg`}
            alt="logo"
            width={50}
            height={50}
          />
          <div className="my-4">
            <div className="mb-5">
              <h1
                className={`text-2xl font-semibold ${
                  role === "auditor" ? "text-[#0093DD]" : "text-[#08B786]"
                }`}
              >
                Ringkasan Pendapatan Desa Bati-Bati Tahun 2025
              </h1>
              <p className="mt-2 text-gray-700">
                {loading
                  ? "Memuat ringkasan..."
                  : summary || "Belum ada ringkasan yang dihasilkan"}
              </p>
            </div>

            <div>
              <h1
                className={`text-2xl font-semibold ${
                  role === "auditor" ? "text-[#0093DD]" : "text-[#08B786]"
                }`}
              >
                Rincian Sumber Pendapatan:
              </h1>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum
                doloribus mollitia saepe officia iste ipsa odit id earum
                delectus veritatis, fugiat laudantium, quos autem totam placeat
                nulla temporibus sunt, atque pariatur consequatur voluptate
                accusantium dignissimos minima vel! Accusamus perspiciatis totam
                ipsum saepe rerum nam, dignissimos maxime exercitationem enim
                cum iure voluptates blanditiis sit illo, quibusdam quo
                consequuntur. Nobis deleniti voluptate, quibusdam porro
                praesentium fugit pariatur libero impedit dignissimos sequi
                dolorem quam quidem nisi cupiditate culpa laboriosam doloremque
                odio dolore? Odit.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-3xl tracking-wide font-semibold text-[#000000] text-center mt-8">
            Welcome, how can i help {role} ?
          </h1>
        </>
      )}
      <div className="relative w-[85%] mx-auto mb-4 mt-5">
        <input
          onChange={(e) => setMessage(e.target.value)}
          value={message}
          type="text"
          placeholder="Cari tau apapun terkait anggaran dan realisasi Desa dengan bantuan AI"
          className="py-3 px-3 rounded-2xl border border-gray-300 focus:outline-none w-full"
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !message.trim()}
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
