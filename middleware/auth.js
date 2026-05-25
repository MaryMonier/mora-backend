import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(403).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // بيحط { role, username } في الـ request
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ===== Middleware جديد =====
// بيتحط على أي route عايزينه admin بس
// لو حد تاني حاول يوصله بيرجعله 403
export const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only 🔒" });
  }
  next();
};