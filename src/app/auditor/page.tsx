import { auth } from "@/auth";
import Hero from "@/components/layouts/Hero/Hero";
import { statistikAuditor, titleAuditorHero } from "@/utils/hero-props";

export default async function Home() {
  const session = await auth();
  return (
    <Hero
      role={session?.user.role || "auditor"}
      statistik={statistikAuditor}
      title={titleAuditorHero}
    ></Hero>
  );
}
