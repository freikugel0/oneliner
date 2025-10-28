import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { errorResponse } from "./lib/api-response";

const AUTH_ROUTES = ["/login", "/register"];
const PROTECTED_PREFIX = "/dashboard";
const API_AUTH_PREFIX = "/api/auth";
const DEFAULT_REDIRECT = "/dashboard";

export default auth((req) => {
  const { nextUrl } = req;
  const pathname = nextUrl.pathname;

  const isAuthenticated = !!req.auth;
  const isAuthRoute = AUTH_ROUTES.includes(pathname);
  const isProtected = pathname.startsWith(PROTECTED_PREFIX);
  const isApiRoute = pathname.startsWith("/api");
  const isAuthApiRoute = pathname.startsWith(API_AUTH_PREFIX);

  if (isAuthenticated && isAuthRoute) {
    return NextResponse.redirect(new URL(DEFAULT_REDIRECT, nextUrl));
  }

  if (!isAuthenticated && isProtected) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  if (!isAuthenticated && isApiRoute && !isAuthApiRoute) {
    return errorResponse("Unauthorized", null, 401);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
