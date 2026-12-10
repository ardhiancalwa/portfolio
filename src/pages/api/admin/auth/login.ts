import type { APIRoute } from "astro";
import { validateCredentials, createSessionToken } from "@/lib/auth";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const contentType = request.headers.get("content-type") || "";
    let username = "";
    let password = "";

    if (contentType.includes("application/json")) {
      const body = await request.json();
      username = body.username;
      password = body.password;
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      username = String(formData.get("username") || "");
      password = String(formData.get("password") || "");
    }

    if (!validateCredentials(username, password)) {
      return new Response(JSON.stringify({ ok: false, error: "Username atau password salah." }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const token = createSessionToken(username);
    cookies.set("ard_admin_session", token, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });

    return new Response(JSON.stringify({ ok: true, message: "Authenticated successfully" }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal authentication error";
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
