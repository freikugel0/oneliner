import axios, { AxiosInstance } from "axios";

export const axiosClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "",
  withCredentials: true,
});

export function getServerAxios(cookieHeader: string): AxiosInstance {
  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
    withCredentials: true,
    headers: { cookie: cookieHeader },
  });
}
