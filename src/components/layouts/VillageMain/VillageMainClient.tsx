"use client";
import AspirasiOverviewWithProvider from "@/components/ui/Village/Aspirasi/AspirasiOverviewWithProvider";
import Komentar from "@/components/ui/Village/Komentar/Komentar";
import ModalProvider from "@/components/ui/Village/ModalReport/ModalReport";
import Overview from "@/components/ui/Village/Overview/Overview";
import { useWrapperVillage } from "@/components/ui/Village/WrapperVillage";
import { User, Village, VillageComment } from "@prisma/client";
import { Session } from "next-auth";

export default function VillageMainClient({
  village,
  slug,
  session,
  userId,
  role,
  comments,
}: {
  village: Village;
  slug: string;
  session: Session | null;
  userId: string;
  role: string;
  comments: (VillageComment & { user: User })[];
}) {
  const { activeTab } = useWrapperVillage();
  return (
    <>
      <div className="w-full md:w-9/12 mt-5 md:mt-0">
        {activeTab === "anggaran" && (
          <>
            <div className="bg-white rounded-lg ml-0 md:ml-4 py-5 px-3 md:px-7">
              <ModalProvider slug={slug} userId={userId}>
                <Overview village={village} role={role} session={session} />
              </ModalProvider>
            </div>
            <div className="md:ml-7 mt-7 ml-1">
              <Komentar comments={comments} role={role} slug={slug} />
            </div>
          </>
        )}

        {activeTab === "aspirasi" && (
          <>
            <div className="bg-white rounded-lg ml-0 md:ml-4 py-5 px-3 md:px-7">
              <AspirasiOverviewWithProvider
                village={village}
                role={role}
                session={session}
                slug={slug}
                userId={userId}
              />
            </div>
          </>
        )}
      </div>
    </>
  );
}
