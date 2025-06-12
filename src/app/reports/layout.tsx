import Navbar from "@/components/layouts/Navbar/Navbar";

export default function ReportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar role={"user"}></Navbar>
      {children}
    </>
  );
}
