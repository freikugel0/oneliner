import { queryOptions } from "@tanstack/react-query";
import { AxiosInstance } from "axios";
import { fetchSettings } from "../fetchers/settings";

export default function userPreferencesOptions(api: AxiosInstance) {
  return queryOptions({
    queryKey: ["me", "settings"],
    queryFn: async () => fetchSettings(api),
    staleTime: 30_000,
  });
}
