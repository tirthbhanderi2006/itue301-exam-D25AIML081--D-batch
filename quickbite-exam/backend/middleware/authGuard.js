function authGuard(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Missing or invalid Authorization header"
    });
  }

  const token = header.substring(7).trim();

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Missing or invalid Bearer token"
    });
  }

  // Demo token format: qb_<base64-email>
  try {
    if (!token.startsWith("qb_")) throw new Error("Invalid token");
    const email = Buffer.from(token.substring(3), "base64").toString("utf8");
    if (!email.includes("@")) throw new Error("Invalid token");

    req.user = { email };
    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Missing or invalid Bearer token"
    });
  }
}

module.exports = authGuard;
