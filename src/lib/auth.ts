import crypto from "node:crypto";

const SESSION_COOKIE_NAME = "ard_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days in seconds

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    import.meta.env.ADMIN_SESSION_SECRET ||
    "default_fallback_secret_key_please_set_in_env_file_12345"
  );
}

function getExpectedUsername(): string {
  return process.env.ADMIN_USERNAME || import.meta.env.ADMIN_USERNAME || "admin";
}

function getExpectedPassword(): string {
  return process.env.ADMIN_PASSWORD || import.meta.env.ADMIN_PASSWORD || "admin123";
}

/**
 * Validates provided credentials against .env variables.
 * Uses timingSafeEqual to protect against timing attacks.
 */
export function validateCredentials(username: unknown, password: unknown): boolean {
  if (typeof username !== "string" || typeof password !== "string") {
    return false;
  }

  const expectedUser = getExpectedUsername();
  const expectedPass = getExpectedPassword();

  const userBuf = Buffer.from(username);
  const expUserBuf = Buffer.from(expectedUser);
  const passBuf = Buffer.from(password);
  const expPassBuf = Buffer.from(expectedPass);

  if (userBuf.length !== expUserBuf.length || passBuf.length !== expPassBuf.length) {
    return false;
  }

  const userMatch = crypto.timingSafeEqual(userBuf, expUserBuf);
  const passMatch = crypto.timingSafeEqual(passBuf, expPassBuf);

  return userMatch && passMatch;
}

/**
 * Creates an HMAC-signed session token.
 */
export function createSessionToken(username: string): string {
  const secret = getSecret();
  const payload = JSON.stringify({
    user: username,
    exp: Date.now() + SESSION_MAX_AGE * 1000,
  });

  const payloadB64 = Buffer.from(payload).toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(payloadB64).digest("base64url");

  return `${payloadB64}.${signature}`;
}

/**
 * Verifies an HMAC-signed session token.
 */
export function verifySessionToken(token: string): boolean {
  try {
    const [payloadB64, signature] = token.split(".");
    if (!payloadB64 || !signature) return false;

    const secret = getSecret();
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(payloadB64)
      .digest("base64url");

    if (signature !== expectedSignature) {
      return false;
    }

    const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf-8"));
    if (typeof payload.exp !== "number" || Date.now() > payload.exp) {
      return false;
    }

    return payload.user === getExpectedUsername();
  } catch {
    return false;
  }
}

/**
 * Parses cookie string from Request header.
 */
export function parseSessionCookie(cookieHeader: string | null | undefined): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE_NAME}=([^;]*)`));
  return match && match[1] ? decodeURIComponent(match[1]) : null;
}

/**
 * Verifies if the request contains a valid admin session.
 */
export function isRequestAuthenticated(request: Request): boolean {
  const cookieHeader = request.headers.get("cookie");
  const token = parseSessionCookie(cookieHeader);
  if (!token) return false;
  return verifySessionToken(token);
}

/**
 * Builds the Set-Cookie header for successful login.
 */
export function createSessionCookie(username: string): string {
  const token = createSessionToken(username);
  const isProd = process.env.NODE_ENV === "production";
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(
    token,
  )}; Path=/; Max-Age=${SESSION_MAX_AGE}; HttpOnly; SameSite=Lax${isProd ? "; Secure" : ""}`;
}

/**
 * Builds the Set-Cookie header to clear session on logout.
 */
export function clearSessionCookie(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`;
}
