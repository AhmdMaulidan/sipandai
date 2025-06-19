import { auth } from "@/auth";
import Komentar from "@/components/ui/Village/Komentar/Komentar";
import ModalInputProvider from "@/components/ui/Village/ModalReport/ModalInput";
import ModalProvider from "@/components/ui/Village/ModalReport/ModalReport";
import AdminOverview from "@/components/ui/Village/Overview/AdminOverview";
import Overview from "@/components/ui/Village/Overview/Overview";
import { Village } from "@prisma/client";

export default async function VillageMain({
  village,
  slug,
}: {
  village: Village;
  slug: string;
}) {
  const session = await auth();
  return (
    <>
      <div className="w-9/12">
        {session?.user.role === "admin" ? (
          <>
            <div className="bg-white rounded-lg ml-4 py-3 px-7">
              <ModalInputProvider villageSlug={slug}>
                <AdminOverview slug={slug}></AdminOverview>
              </ModalInputProvider>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white rounded-lg ml-4 py-3 px-7">
              <ModalProvider>
                <Overview
                  village={village}
                  role={session?.user.role ?? "user"}
                ></Overview>
              </ModalProvider>
            </div>
            <div className="ml-7 mt-7">
              <Komentar
                role={session?.user.role ?? "user"}
                slug={slug}
              ></Komentar>
            </div>
          </>
        )}
      </div>
    </>
  );
}
