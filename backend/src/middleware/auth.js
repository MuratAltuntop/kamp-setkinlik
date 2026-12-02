import jwt from "jsonwebtoken";

function unauthorized(res, message = "Unauthorized") {
  return res.status(401).json({ error: { message } });
}

export function auth(req, res, next) {
  const header = req.headers.authorization;
  if (typeof header !== "string" || !header.startsWith("Bearer ")) {
    return unauthorized(res, "Missing or malformed Authorization header");
  }
  const token = header.slice("Bearer ".length).trim();
  try {
    // decode değil verify: imza ve süre kontrol edilir
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload.sub) return unauthorized(res, "Invalid token");
    req.user = { id: payload.sub };
    next();
  } catch {
    return unauthorized(res, "Invalid or expired token");
  }
}
