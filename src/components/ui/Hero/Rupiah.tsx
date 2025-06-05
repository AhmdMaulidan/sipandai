export default function Rupiah({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="text-gray-500 text-3xl font-bold">Rp.</span>
      {children}
      <span className="text-gray-500 text-3xl font-bold">T</span>
    </>
  );
}
