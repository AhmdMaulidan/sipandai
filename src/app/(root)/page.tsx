import { auth } from "@/auth";
import Hero from "@/components/layouts/Hero/Hero";
import { prisma } from "@/lib/db";
import {
  statistikAdmin,
  statistikAuditor,
  statistikUser,
  titleAdminHero,
  titleAuditorHero,
  titleUserHero,
} from "@/utils/hero-props";

export default async function Home() {
  const session = await auth();

  if (!session?.user.id) {
    return (
      <Hero
        role={"user"}
        statistik={statistikUser}
        title={titleUserHero}
      ></Hero>
    );
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session?.user.id,
    },
  });

  return (
    <>
      {session?.user?.role === "admin" && (
        <Hero
          role={session?.user.role || "admin"}
          statistik={statistikAdmin}
          title={titleAdminHero}
          villages={user?.village || ["bati-bati"]}
        ></Hero>
      )}

      {session?.user?.role === "auditor" && (
        <Hero
          role={session?.user.role || "auditor"}
          statistik={statistikAuditor}
          title={titleAuditorHero}
          villages={user?.village || []}
        ></Hero>
      )}

      {session?.user?.role != "admin" && session?.user?.role != "auditor" && (
        <Hero
          role={session?.user.role || "user"}
          statistik={statistikUser}
          title={titleUserHero}
        ></Hero>
      )}
    </>
  );
}
