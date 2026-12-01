import crypto from "node:crypto";

export const SESSION_COOKIE_NAME = "portfolio_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export const jsonResponse = (data, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });

const getSigningKey = () => {
  const rawSecret = process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD;
  if (!rawSecret) return null;
  return crypto
    .createHmac("sha256", "portfolio-admin-session-v1")
    .update(rawSecret)
    .digest();
};

export const verifyPassword = (candidate) => {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof candidate !== "string") return false;

  const expectedDigest = crypto.createHash("sha256").update(expected).digest();
  const candidateDigest = crypto.createHash("sha256").update(candidate).digest();
  return crypto.timingSafeEqual(expectedDigest, candidateDigest);
};

export const createSessionToken = () => {
  const key = getSigningKey();
  if (!key) return null;

  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = String(expiresAt);
  const sig = crypto.createHmac("sha256", key).update(payload).digest("hex");
  return `${payload}.${sig}`;
};

const parseCookies = (cookieHeader = "") => {
  const cookies = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const name = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (name) cookies[name] = decodeURIComponent(val);
  }
  return cookies;
};

export const isAuthenticated = (req) => {
  const key = getSigningKey();
  if (!key) return false;

  const cookies = parseCookies(req.headers.get("cookie") || "");
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token || !token.includes(".")) return false;

  const [payload, sig] = token.split(".");
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;

  const expectedSig = crypto.createHmac("sha256", key).update(payload).digest("hex");
  if (sig.length !== expectedSig.length) return false;

  return crypto.timingSafeEqual(Buffer.from(sig, "utf8"), Buffer.from(expectedSig, "utf8"));
};

const isHttpsRequest = (req) => {
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return req.url.startsWith("https://");
};

export const buildSessionCookie = (req, token) => {
  const secureFlag = isHttpsRequest(req) ? "; Secure" : "";
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secureFlag}`;
};

export const buildClearCookie = (req) => {
  const secureFlag = isHttpsRequest(req) ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`;
};
