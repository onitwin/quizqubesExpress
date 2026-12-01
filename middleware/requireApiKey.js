const crypto = require("crypto"); //out of the box node encryption.

module.exports = (req, res, next) => {
  // public, read-only requests pass straight through - i.e. get methods do not require API key
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();

  //check if request has x-api-key in header
  const provided = Buffer.from(req.get("x-api-key") || "");
  const expected = Buffer.from(process.env.ADMIN_API_KEY || "");

  const ok =
    expected.length > 0 &&
    provided.length === expected.length &&
    crypto.timingSafeEqual(provided, expected);

  if (!ok) return res.status(401).json({ error: "Unauthorized" });
  next();
};
