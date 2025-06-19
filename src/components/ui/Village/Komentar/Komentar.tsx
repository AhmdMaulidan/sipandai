// Komentar.tsx
import Netizen from "./Netizen";
import { prisma } from "@/lib/db";
import KomentarForm from "./KomentarForm"; // 👈 import the form

export default async function Komentar({
  slug,
  role,
}: {
  slug: string;
  role: string;
}) {
  const comment = await prisma.villageComment.findMany({
    where: { VillageSlug: slug },
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-bold text-xl md:text-2xl">
        {comment.length} Komentar
      </h1>
      <KomentarForm slug={slug} role={role} />

      <div className="mt-7">
        {comment.map((data) => (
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
