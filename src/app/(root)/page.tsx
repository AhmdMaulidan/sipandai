import { auth } from "@/auth";
import Hero from "@/components/layouts/Hero/Hero";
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
  return (
    <>
      {session?.user?.role === "admin" && (
        <Hero
          role={session?.user.role || "admin"}
          statistik={statistikAdmin}
          title={titleAdminHero}
        ></Hero>
      )}

      {session?.user?.role === "auditor" && (
        <Hero
          role={session?.user.role || "auditor"}
          statistik={statistikAuditor}
          title={titleAuditorHero}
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
