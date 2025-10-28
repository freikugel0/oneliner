import { getServerAxios } from "@/api/client";
import infiniteQueryJournalOptions from "@/api/queryOptions/journals";
import JournalForm from "@/components/forms/journal-form";
import JournalsInfiniteClient from "@/components/journals/journals-infinite-client";
import JournalsSearchBox from "@/components/journals/journals-search-box";
import { auth } from "@/lib/auth";
import { getGreeting } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { cookies } from "next/headers";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const session = await auth();
  const user = session?.user;

  const cookieStore = await cookies();
  const api = getServerAxios(cookieStore.toString());
  const qc = new QueryClient();

  const sp = await searchParams;
  const qRaw = Array.isArray(sp?.q) ? sp.q[0] : sp?.q;
  const q = (qRaw ?? "").trim();

  await qc.prefetchInfiniteQuery(infiniteQueryJournalOptions(api, q));

  return (
    <div className="overflow-auto flex justify-center w-full py-10">
      <div className="w-3xl flex flex-col gap-10 px-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-medium">
            {getGreeting()}, {user?.name}!
          </h1>
          <span className="text-gray-700 dark:text-gray-300">
            How was your day in one sentence?
          </span>
        </div>
        <JournalForm />
        <div className="flex flex-col gap-6">
          <JournalsSearchBox initialValue={q} />
          <HydrationBoundary state={dehydrate(qc)}>
            <JournalsInfiniteClient search={q} />
          </HydrationBoundary>
        </div>
      </div>
    </div>
  );
}
