import { defineMiddleware } from "astro:middleware";
import { verifySessionToken } from "@/lib/auth";

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  // Normalize pathname (remove trailing slash except for root)
  const cleanPath = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  // For all public portfolio routes, bypass immediately without touching cookies/headers
  if (!cleanPath.startsWith("/admin")) {
    return next();
  }

  // Only check session cookie for /admin routes
  const sessionCookie = context.cookies.get("ard_admin_session");
  const token = sessionCookie?.value;
  const isAuth = Boolean(token && verifySessionToken(token));

  // Protect all /admin routes except /admin/login
  if (cleanPath !== "/admin/login") {
    if (!isAuth) {
      return context.redirect("/admin/login");
    }
  }

  // If already authenticated, redirect /admin/login to /admin
  if (cleanPath === "/admin/login") {
    if (isAuth) {
      return context.redirect("/admin");
    }
  }

  return next();
});
