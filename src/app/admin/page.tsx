import { auth } from "@/auth";
import Hero from "@/components/layouts/Hero/Hero";
import { statistikAdmin, titleAdminHero } from "@/utils/hero-props";

export default async function Home() {
  const session = await auth();
  return (
    <Hero
      role={session?.user.role || "admin"}
      statistik={statistikAdmin}
      title={titleAdminHero}
    ></Hero>
  );
}
