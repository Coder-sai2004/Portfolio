import {
  buildClearCookie,
  buildSessionCookie,
  createSessionToken,
  isAuthenticated,
  jsonResponse,
  verifyPassword,
} from "./_shared/auth.mjs";

export default async (req) => {
  if (req.method === "GET") {
    const configured = Boolean(process.env.ADMIN_PASSWORD);
    return jsonResponse({
      authenticated: isAuthenticated(req),
      configured,
    });
  }

  if (req.method === "POST") {
    if (!process.env.ADMIN_PASSWORD) {
      return jsonResponse(
        {
          error:
            "ADMIN_PASSWORD is not configured on the server. Add ADMIN_PASSWORD in Netlify Environment Variables (or local .env with netlify dev).",
        },
        500
      );
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON body." }, 400);
    }

    if (!verifyPassword(body?.password)) {
      return jsonResponse({ error: "Incorrect password." }, 401);
    }

    const token = createSessionToken();
    if (!token) {
      return jsonResponse({ error: "Failed to create session token." }, 500);
    }

    return jsonResponse(
      { authenticated: true },
      200,
      { "Set-Cookie": buildSessionCookie(req, token) }
    );
  }

  if (req.method === "DELETE") {
    return jsonResponse(
      { authenticated: false },
      200,
      { "Set-Cookie": buildClearCookie(req) }
    );
  }

  return jsonResponse({ error: "Method not allowed." }, 405);
};
