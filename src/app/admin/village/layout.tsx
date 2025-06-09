import Navbar from "@/components/layouts/Navbar/Navbar";
import ModalProvider from "@/components/ui/Village/ModalReport/ModalReport";

export default function PemerintahLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ModalProvider>
        <Navbar></Navbar>
        {children}
      </ModalProvider>
    </>
  );
}
