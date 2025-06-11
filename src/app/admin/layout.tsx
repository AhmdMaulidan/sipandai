import { auth } from "@/auth";
import Navbar from "@/components/layouts/Navbar/Navbar";
import ModalProvider from "@/components/ui/Village/ModalReport/ModalReport";

export default async function PemerintahLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  return (
    <>
      <ModalProvider>
        <Navbar role={session?.user.role || "admin"}></Navbar>
        {children}
      </ModalProvider>
    </>
  );
}
