import ModalAspirasiProvider from "../ModalReport/ModalAspirasi";
import AspirasiOverview from "./AspirasiOverview";
import { useRef } from "react";

export default function AspirasiOverviewWithProvider({
  village,
  role,
  session,
  slug,
  userId,
}: {
  village: any;
  role: string;
  session: any;
  slug: string;
  userId: string;
}) {
  const getAspirasiDataRef = useRef<(() => void) | null>(null);

  return (
    <ModalAspirasiProvider
      slug={slug}
      userId={userId}
      onSuccess={() => {
        if (getAspirasiDataRef.current) getAspirasiDataRef.current();
      }}
    >
      <AspirasiOverview
        village={village}
        role={role}
        session={session}
        setGetAspirasiDataRef={(fn: () => void) => {
          getAspirasiDataRef.current = fn;
        }}
      />
    </ModalAspirasiProvider>
  );
}