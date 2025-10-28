import type { AxiosInstance } from "axios";
import type { UserPreferences, AiStyle } from "@/generated/prisma";

export type Settings = UserPreferences;
export type SettingsResponse = { data: Settings };

export async function fetchSettings(api: AxiosInstance): Promise<Settings> {
  const res = await api.get<SettingsResponse>("/api/me/settings");
  return res.data.data;
}

export type PatchSettingsInput = {
  aiStyle?: AiStyle;
};

export async function patchSettings(
  api: AxiosInstance,
  payload: PatchSettingsInput,
): Promise<Settings> {
  const res = await api.patch<SettingsResponse>("/api/me/settings", payload);
  return res.data.data;
}
