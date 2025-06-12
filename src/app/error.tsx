"use client";

import { useRouter } from "next/navigation";

export default function Error() {
  const route = useRouter();

  return (
    <div className="flex flex-col items-center min-h-screen justify-center">
      <h1 className="text-9xl">500</h1>
      <h2 className="mb-5 text-xl">Something went wrong</h2>
      <div className="bg-blue-700 text-white p-3" onClick={() => route.back()}>
        Back to Home
      </div>
    </div>
  );
}
