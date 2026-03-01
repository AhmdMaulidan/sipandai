"use client";

import Netizen from "./Netizen";
import KomentarForm from "./KomentarForm";
import { VillageComment, User } from "@prisma/client";

export default function Komentar({
  slug,
  role,
  comments,
}: {
  slug: string;
  role: string;
  comments: (VillageComment & { user: User })[];
}) {
  return (
    <div>
      <h1 className="font-bold text-xl md:text-2xl">
        {comments.length} Komentar
      </h1>
      <KomentarForm slug={slug} role={role} />

      <div className="mt-7">
        {comments.map((data) => (
          <Netizen
            key={data.id}
            user={data.user.email || "Anonim"}
            image={data.user.image || null}
            komentar={data.text}
            tanggal={data.createdAt}
          />
        ))}
      </div>
    </div>
  );
}
