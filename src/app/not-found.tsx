"use client";

import { useRouter } from "next/navigation";

export default function NotFound() {
  const route = useRouter();

  return (
    <div className="flex flex-col items-center min-h-screen justify-center">
      <h1 className="text-9xl">404</h1>
      <h2 className="mb-5 text-xl">Page Not Found</h2>
      <div className="bg-blue-700 text-white p-3" onClick={() => route.back()}>
        Go Back
      </div>
    </div>
  );
}
