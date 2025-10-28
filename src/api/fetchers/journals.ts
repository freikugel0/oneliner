import { Journal } from "@/generated/prisma";
import { AxiosInstance } from "axios";

export type JournalsResponse = { data: Journal[]; nextCursor: number | null };

export async function fetchJournalsInfinite(
  api: AxiosInstance,
  {
    limit = 10,
    cursor,
    q = "",
  }: { limit?: number; cursor?: number | null; q?: string },
): Promise<JournalsResponse> {
  const res = await api.get<JournalsResponse>("/api/journals", {
    params: { limit, cursor, q },
  });
  return res.data;
}

export async function deleteAllJournals(api: AxiosInstance) {
  const res = await api.delete("/api/journals");
  return res.data;
}
