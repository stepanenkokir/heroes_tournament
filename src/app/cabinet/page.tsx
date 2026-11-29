import { cookies } from "next/headers";
import { getPublicAuthOptions } from "@/auth/config";
import { USER_COOKIE, verifyUserSession } from "@/auth-cookie";
import { CabinetClient } from "@/components/CabinetClient";
import { getCabinetView, getHomePortalData } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function CabinetPage({
  searchParams
}: {
  searchParams: Promise<{ auth?: string }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const userId = verifyUserSession(cookieStore.get(USER_COOKIE)?.value);
  const cabinet = getCabinetView(userId);
  const { upcomingVotingDisputes } = getHomePortalData();

  return (
    <CabinetClient
      cabinet={cabinet}
      openDisputes={upcomingVotingDisputes}
      auth={getPublicAuthOptions()}
      authFailed={params.auth === "error"}
    />
  );
}
