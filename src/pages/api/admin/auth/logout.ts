import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ cookies }) => {
  cookies.delete("ard_admin_session", { path: "/" });
  return new Response(JSON.stringify({ ok: true, message: "Logged out successfully" }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
