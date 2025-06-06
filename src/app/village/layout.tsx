import Navbar from "@/components/layouts/Navbar/Navbar";

export default function VillageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar></Navbar>
      {children}
    </>
  );
}
