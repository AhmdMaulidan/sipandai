export default function NavModal({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded py-2 pl-2 top-14 w-[140px] right-0 absolute bg-stone-100 flex flex-col z-50">
      {children}
    </div>
  );
}
