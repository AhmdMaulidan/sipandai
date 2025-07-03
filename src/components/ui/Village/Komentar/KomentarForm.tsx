"use client";

import { useState, useTransition } from "react";
import Button from "../../Navbar/Button";
import { postComment } from "@/action/postComment";
import { useSession } from "next-auth/react";

export default function KomentarForm({
  slug,
  role,
}: {
  slug: string;
  role: string;
}) {
  const [text, setText] = useState("");
  const [isPending, startTransition] = useTransition();
  const { data: session } = useSession();
  const handleSubmit = () => {
    if (!session?.user?.id) {
      window.location.href = "/login";
      return;
    }

    if (!text.trim()) return;

    startTransition(async () => {
      await postComment({
        text,
        userId: session.user.id,
        villageSlug: slug,
      });
      setText("");
    });
  };

  return (
    <>
      <div className="mt-7 flex">
        <img
          src="/assets/Village/VillageMain/profile.svg"
          alt="profile"
          width={50}
          height={50}
          className="mr-5"
        />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tambah Komentar..."
          className="border-b-1 border-gray-400 w-full outline-none placeholder:text-lg md:text-xl"
        />
      </div>
      <div className="text-right mt-5">
        <Button
          onClick={() => setText("")}
          className="font-semibold text-lg cursor-pointer"
        >
          Batal
        </Button>
        <Button
          onClick={handleSubmit}
          className={`ml-5 text-white ${
            role === "auditor" ? "bg-[#0093DD]" : "bg-[#08B786]"
          } font-semibold text-md rounded-2xl px-2 md:px-4 py-2 cursor-pointer`}
        >
          {isPending ? "Mengirim..." : "Komentar"}
        </Button>
      </div>
    </>
  );
}
