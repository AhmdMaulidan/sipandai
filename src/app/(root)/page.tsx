import { auth } from "@/auth";
import Hero from "@/components/layouts/Hero/Hero";
import { statistikUser, titleUserHero } from "@/utils/hero-props";

export default async function Home() {
  const session = await auth();
  return (
    <Hero role={session?.user.role || "user"} statistik={statistikUser} title = {titleUserHero}></Hero>
  );
}
