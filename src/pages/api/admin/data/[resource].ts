import type { APIRoute } from "astro";
import fs from "node:fs/promises";
import path from "node:path";
import { isRequestAuthenticated } from "@/lib/auth";
import { getResource, saveResource } from "@/lib/db";

export const prerender = false;

const ALLOWED_RESOURCES = ["profile", "projects", "skills", "experience", "articles"] as const;
type AllowedResource = (typeof ALLOWED_RESOURCES)[number];

function getResourceFilePath(resource: string): string | null {
  if (!ALLOWED_RESOURCES.includes(resource as AllowedResource)) {
    return null;
  }
  return path.join(process.cwd(), "src", "data", `${resource}.json`);
}

export const GET: APIRoute = async ({ params, request }) => {
  if (!isRequestAuthenticated(request)) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const resource = params.resource;
  const filePath = resource ? getResourceFilePath(resource) : null;

  if (!resource || !filePath) {
    return new Response(JSON.stringify({ ok: false, error: `Invalid resource: ${resource}` }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    // Read local file as fallback baseline
    let fallbackData: unknown = null;
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      fallbackData = JSON.parse(raw);
    } catch {
      fallbackData = null;
    }

    // Fetch from PostgreSQL database with fallback
    const data = await getResource(resource, fallbackData);

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error reading resource";
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};

export const POST: APIRoute = async ({ params, request }) => {
  if (!isRequestAuthenticated(request)) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const resource = params.resource;
  const filePath = resource ? getResourceFilePath(resource) : null;

  if (!resource || !filePath) {
    return new Response(JSON.stringify({ ok: false, error: `Invalid resource: ${resource}` }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const body = await request.json();
    if (body === undefined || body === null) {
      return new Response(JSON.stringify({ ok: false, error: "Missing or invalid payload" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // 1. Save to PostgreSQL database
    const dbSaved = await saveResource(resource, body);

    // 2. Mirror to local JSON file on disk (if filesystem is writable)
    try {
      const formattedJson = JSON.stringify(body, null, 2) + "\n";
      await fs.writeFile(filePath, formattedJson, "utf-8");
    } catch (fsErr) {
      console.warn(`[api] Local mirror write skipped (read-only filesystem):`, fsErr);
    }

    return new Response(
      JSON.stringify({
        ok: true,
        message: `Resource '${resource}' saved successfully to PostgreSQL database`,
        dbSaved,
        updatedAt: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error saving resource";
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};

export const PUT = POST;

