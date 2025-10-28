import { getServerAxios } from "@/api/client";
import userPreferencesOptions from "@/api/queryOptions/settings";
import SettingsMenu from "@/components/settings-menu-client";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { cookies } from "next/headers";

export default async function SettingsPage() {
  const cookieStore = await cookies();
  const api = getServerAxios(cookieStore.toString());
  const qc = new QueryClient();

  await qc.prefetchQuery(userPreferencesOptions(api));

  return (
    <div className="overflow-auto flex justify-center w-full py-10">
      <HydrationBoundary state={dehydrate(qc)}>
        <SettingsMenu />
      </HydrationBoundary>
    </div>
  );
}
