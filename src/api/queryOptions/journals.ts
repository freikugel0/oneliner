import { infiniteQueryOptions } from "@tanstack/react-query";
import { fetchJournalsInfinite } from "../fetchers/journals";
import { AxiosInstance } from "axios";

export default function infiniteQueryJournalOptions(
  api: AxiosInstance,
  q: string,
) {
  return infiniteQueryOptions({
    queryKey: ["journalsInfinite", { limit: 10, q }],
    queryFn: ({ pageParam }) =>
      fetchJournalsInfinite(api, { limit: 10, cursor: pageParam ?? null, q }),
    initialPageParam: null,
    getNextPageParam: (last: any) => last.nextCursor,
  });
}
