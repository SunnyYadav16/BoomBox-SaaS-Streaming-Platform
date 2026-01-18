// Middleware to verify JWT token sent by the client
import jwt from "jsonwebtoken";

export function requireAuth (req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // attaching the user id to the request object, this will make it available in the endpoints that use this middleware
    req.userId = payload.userId;
    req.email = payload.email;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized" });
  }
}

export const requireAuthAdmin = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized - you must be logged in!" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // attaching the user id to the request object, this will make it available in the endpoints that use this middleware
    const isAdmin = process.env.ADMIN_EMAIL === payload.email;

    if (!isAdmin) {
      return res.status(403).json({ error: "Unauthorized - you must be an admin!" });
    }

    next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized" });
  }

}