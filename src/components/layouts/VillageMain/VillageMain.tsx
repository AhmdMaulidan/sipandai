import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { Village } from "@prisma/client";
import VillageMainClient from "./VillageMainClient";

export default async function VillageMain({
  village,
  slug,
}: {
  village: Village;
  slug: string;
}) {
  const session = await auth();

  const comments = await prisma.villageComment.findMany({
    where: { VillageSlug: slug },
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <VillageMainClient
      village={village}
      slug={slug}
      session={session}
      userId={session?.user.id || ""}
      role={session?.user.role ?? "user"}
      comments={comments}
    />
  );
}
