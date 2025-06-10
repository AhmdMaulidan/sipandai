import { auth } from "@/auth";
import Navbar from "@/components/layouts/Navbar/Navbar";

export default async function VillageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  return (
    <>
      <Navbar role={session?.user.role || 'auditor'} />
      {children}
    </>
  );
}
